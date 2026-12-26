# Database and admin page

The site works without a database: every page holds a full copy of the content.
Connecting Supabase adds a private admin page at `/admin/`, a contact form that
saves messages, and image uploads. If the database is unreachable, visitors see
the copy in the pages.

## Set up (once)

1. Create a project at https://supabase.com/dashboard. Keep the database password private.
2. Open **SQL Editor**, paste all of `setup.sql` and run it. Do the same with `seed.sql`.
3. Under **Authentication**, turn off new user sign-ups in the sign-in settings.
4. In **Authentication > Users**, add one user with your email and a strong password, and mark the email as confirmed.
5. In **SQL Editor**, make that user the admin (use your own email):

   ```sql
   insert into private.admins (user_id)
   select id from auth.users where email = 'you@example.com';
   ```

   It should report one row. If it reports none, the email does not match.
6. Open **Connect** and copy the project URL and the **publishable** key into `site-config.js`.
   Never use a secret or `service_role` key there.
7. Publish the site, then sign in at `/admin/`.

## Contact messages by email

Each message is saved for the admin page and also sent to Netlify Forms, which
emails it with the visitor as Reply-to. In Netlify, open the site and:

1. **Forms**: choose **Enable form detection**, then deploy the site again.
2. **Forms > Submission notifications**: add an **Email notification** for the
   `contact` form with the address that should receive messages.

If the email does not arrive, look in the spam folder and in Netlify's spam
submissions. The message is still in the admin page.

## Change the password

Open **Password** in the admin page. It asks for the current password, then signs
out every other device. Do not delete the user to change its password, because
that also removes its admin access.

## Forgotten password

The admin email is the address listed under **Authentication > Users**. Supabase's
built-in email service only writes to members of the Supabase team, so reset the
password from the dashboard:

1. In **Authentication > Users**, delete the user, then add it again with the same
   email and a new password, with **Auto Confirm User** ticked. This does not touch
   your content or messages.
2. Run the command from step 5 above again, because deleting the user also removes
   its admin access.

To change the username, edit `usernames` in `site-config.js`.

## Good to know

- Free Supabase projects can be paused when unused. The site keeps working from
  its built-in copy, but the admin page and contact form need the project running.
- The built-in copy does not change when you edit in the admin page.
  Update `index.html` now and then so both match.
- The first six projects keep their own designed case study pages in `projects/`.
  New projects get a page at `project.html?p=address-name`.
- Everyone can read published content. Only people in `private.admins` can change
  content or read messages. The rules are in `setup.sql`.
- `admin/vendor/` holds supabase-js 2.121.0 (MIT licence).
