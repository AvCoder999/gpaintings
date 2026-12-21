import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

async function sha256(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (request.method !== "POST") {
    return new Response(JSON.stringify({ success: false, message: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const body = await request.json();
    const reviewer = String(body.reviewer || "").trim();
    const rating = Number(body.rating);
    const year = Number(body.year);
    const text = String(body.review || "").trim();

    if (!reviewer || !text || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      return new Response(JSON.stringify({ success: false, message: "Invalid feedback" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const token = crypto.randomUUID().replaceAll("-", "") + crypto.randomUUID().replaceAll("-", "");
    const tokenHash = await sha256(token);

    const { data: review, error } = await supabase
      .from("reviews")
      .insert({
        reviewer_name: reviewer,
        rating,
        year: Number.isInteger(year) ? year : null,
        text,
        status: "pending",
        token_hash: tokenHash,
      })
      .select("id")
      .single();

    if (error) throw error;

    const functionBase = `${Deno.env.get("SUPABASE_URL")}/functions/v1/moderate-review`;
    const approveUrl = `${functionBase}?id=${review.id}&action=approve&token=${token}`;
    const rejectUrl = `${functionBase}?id=${review.id}&action=reject&token=${token}`;
    const notificationEmail = Deno.env.get("REVIEW_NOTIFICATION_EMAIL") || "spartak.av100@gmail.com";
    const web3formsKey = Deno.env.get("WEB3FORMS_ACCESS_KEY") || "";

    if (!web3formsKey) {
      throw new Error("WEB3FORMS_ACCESS_KEY is not configured");
    }

    const emailResponse = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: web3formsKey,
        subject: `Review approval requested (${rating}/5) from ${reviewer}`,
        from_name: reviewer,
        email: notificationEmail,
        reviewer,
        rating: `${rating} / 5`,
        year: String(year || ""),
        review: text,
        approve_url: approveUrl,
        reject_url: rejectUrl,
        message: `A customer submitted a new review and it is not public until approved.\n\nReviewer: ${reviewer}\nRating: ${rating}/5\nYear: ${year || "Not provided"}\nReview: ${text}\n\nApprove: ${approveUrl}\nReject: ${rejectUrl}`,
      }),
    });

    const emailResult = await emailResponse.json().catch(() => ({}));
    if (!emailResponse.ok || !emailResult.success) {
      throw new Error("Could not send review approval email");
    }

    return new Response(JSON.stringify({ success: true, message: "Feedback submitted for approval" }), {
      status: 201,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ success: false, message: "Could not submit feedback" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
