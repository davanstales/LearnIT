# Lingua

A playful language-learning app built with HTML, CSS, and JavaScript. Supabase
Auth manages accounts; PostgreSQL stores XP and challenge progress with
row-level security.

## Supabase setup

1. In the Supabase SQL Editor, run [`supabase-schema.sql`](./supabase-schema.sql).
   Rerun it after updates to install the admin-role, profile, and lesson-override
   policies.
2. Confirm the project URL and publishable key at the top of `app.js` match your
   Supabase project. The publishable key is intended for browser use; never put
   a `service_role` key or database password in frontend code.
3. Configure the Supabase Auth email-confirmation setting for your intended
   signup flow. With confirmation enabled, new learners need to confirm their
   email before logging in.
4. Serve the app over HTTP. For example, run `python3 -m http.server 8000` in
   this folder and open `http://localhost:8000`. Opening `index.html` directly
   will not load the Supabase client module.

## Create an administrator

1. Register the administrator using the app, then confirm the email address.
   Never add the password to source code or share a Supabase `service_role` key.
2. In the SQL Editor, promote the confirmed account. Replace the email below
   with the exact email used at registration:

   ```sql
   do $$
   declare
     admin_user_id uuid;
   begin
     select id into admin_user_id
     from auth.users
     where lower(email) = lower('admin@example.com')
       and email_confirmed_at is not null;

     if admin_user_id is null then
       raise exception 'No confirmed account found for that email';
     end if;

     insert into public.user_roles (user_id, role)
     values (admin_user_id, 'admin')
     on conflict (user_id) do update set role = excluded.role;
   end
   $$;
   ```

Admin users get an Admin Studio view to list learner profiles, adjust learner
XP, and edit lesson challenge titles, translations, words, choices, and hints.
Creating, disabling, or deleting Supabase Auth accounts remains an owner-level
operation in Supabase; the browser app never receives privileged credentials.

Registration and login use Supabase Auth. XP and challenge completion sync to
the signed-in user's `user_progress` row. Row-level security restricts access
to that user's row. Accounts and progress from the old browser-only demo are
not migrated; the old plaintext local account list is removed when the app
starts.

## Learning features

- Choose from Spanish, French, Japanese, German, Italian, Portuguese, Korean,
  Filipino, or Mandarin Chinese.
- Build sentences from shuffled word choices, use hints, and earn XP.
- Track challenge completion and level progress across devices.
- Switch between light and dark themes.

The app is responsive and supports reduced-motion preferences.
