# New restaurant setup

1. Create a new Supabase project.
2. SQL Editor: paste and run `supabase/schema.sql`.
3. Add the restaurant's dishes to the `ember_menu` table.
4. Authentication > Users: create the staff user (Auto Confirm on).
5. SQL Editor (put the real email):
   `update auth.users set raw_app_meta_data = raw_app_meta_data || '{"ember_staff":true}' where email = 'STAFF_EMAIL';`
6. Vercel: new project from this repo. Add environment variables:
   `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `supabasekey` (secret key), `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`.
   New VAPID keys per restaurant: `npx web-push generate-vapid-keys`.
7. Add the real merchant code variables used in `app/api/payments/route.ts`.
8. Test: order, payment, kitchen, pickup code, alert.

Not yet automatic: restaurant name, logo, colours and contacts are still written in the code.
