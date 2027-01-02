# New restaurant setup

1. Copy this repo for the client.
2. Edit `client.config.json`: name, logo letters, colour, phone, location, hours, merchant codes, words.
   Logo image: add a square `public/logo.png`.
3. New Supabase project. Run `supabase/schema.sql`, then `supabase/002_branding.sql`, in the SQL Editor.
4. Add the menu in the `ember_menu` table (CSV import works).
5. Authentication > Users: create the staff user (Auto Confirm on), then run:
   `update auth.users set raw_app_meta_data = raw_app_meta_data || '{"ember_staff":true}' where email = 'STAFF_EMAIL';`
6. Vercel: new project. Environment variables: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `supabasekey`,
   `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` (new keys per restaurant).
7. Before going live: replace DEMO merchant codes and remove the DEMO banner in `app/screens.css`.
8. Test: order, payment, kitchen, pickup code, alert.

The repo is public: never put secret keys or passwords in any file.
