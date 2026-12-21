import { createClient } from "npm:@supabase/supabase-js@2";

async function sha256(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function page(title: string, message: string, approved = false) {
  const color = approved ? "#047857" : "#334155";
  return new Response(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title></head><body style="font-family:system-ui,sans-serif;background:#f8fafc;color:#0f172a;margin:0;padding:48px 16px"><main style="max-width:520px;margin:auto;background:white;border:1px solid #e2e8f0;border-radius:16px;padding:28px"><h1 style="margin-top:0;color:${color}">${title}</h1><p>${message}</p></main></body></html>`, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}

Deno.serve(async (request) => {
  const url = new URL(request.url);
  const id = url.searchParams.get("id") || "";
  const action = url.searchParams.get("action") || "";
  const token = url.searchParams.get("token") || "";

  if (!id || !["approve", "reject"].includes(action) || token.length < 32) {
    return page("Invalid moderation link", "This link is missing required information.");
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const tokenHash = await sha256(token);
    const { data: review, error: readError } = await supabase
      .from("reviews")
      .select("id,status,token_hash")
      .eq("id", id)
      .single();

    if (readError || !review) {
      return page("Review not found", "The feedback may have been removed or the link is no longer valid.");
    }

    if (review.status !== "pending") {
      return page("Already moderated", "This feedback has already been approved or rejected.");
    }

    if (review.token_hash !== tokenHash) {
      return page("Invalid moderation link", "The approval token is not valid.");
    }

    const status = action === "approve" ? "approved" : "rejected";
    const { error: updateError } = await supabase
      .from("reviews")
      .update({ status, moderated_at: new Date().toISOString(), token_hash: null })
      .eq("id", id)
      .eq("status", "pending")
      .eq("token_hash", tokenHash);

    if (updateError) throw updateError;

    if (status === "approved") {
      return page("Review approved", "The feedback is now public on the website.", true);
    }
    return page("Review rejected", "The feedback has been rejected and will not be shown on the website.");
  } catch (error) {
    console.error(error);
    return page("Moderation failed", "The change could not be saved. Please try the link again later.");
  }
});
