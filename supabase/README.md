# Supabase review moderation setup

## 1. Create the table

Run `supabase/migrations/202612210001_create_reviews.sql` in the Supabase SQL Editor.

## 2. Set Edge Function secrets

Set these secrets in the Supabase Dashboard or with the Supabase CLI:

- `WEB3FORMS_ACCESS_KEY` — the existing Web3Forms access key
- `REVIEW_NOTIFICATION_EMAIL` — `spartak.av100@gmail.com`

CLI example:

```bash
supabase secrets set WEB3FORMS_ACCESS_KEY="YOUR_KEY" REVIEW_NOTIFICATION_EMAIL="spartak.av100@gmail.com"
```

The Edge runtime already supplies `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.

## 3. Deploy the functions

```bash
supabase functions deploy submit-feedback --no-verify-jwt
supabase functions deploy moderate-review --no-verify-jwt
```

The project URL is `https://xelppkcflphjonsffqxz.supabase.co`. Only the publishable key is used by the browser.

## Behavior

- New feedback goes to `reviews` with `status = pending`.
- The owner receives an approve/reject email with one-time moderation links.
- Only approved rows are publicly readable.
- Browser `localStorage` is no longer used to publish reviews.
