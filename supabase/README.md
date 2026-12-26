# Database and admin page

The home page shows the content stored in Supabase, which you edit in the private
admin page at `/admin/`. While it loads, visitors see a placeholder. If the
database does not answer, returning visitors see the last content their browser
saved, and new visitors see a short message with a "Try again" button.

## Set up (once)

1. Create a project at https://supabase.com/dashboard in the region closest to your visitors
   (South Asia, Mumbai). The region cannot be changed later. Keep the database password private.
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

- Free Supabase projects can be paused when unused. New
  visitors then see "The portfolio could not be loaded" until you restore it.
- `.github/workflows/database-check.yml` reads the content once a day, which helps
  keep the project active, and fails if the database does not answer. GitHub turns
  scheduled checks off in public repositories after 60 days without activity.
- `index.html` still holds a written copy for search engines, link previews and
  visitors without JavaScript. Update it now and then so both match.
- To show that copy to everyone again, remove `load.js` from the pages.
- Project overviews come from the database too. The first eight keep their addresses in
  `projects/`; new projects get a page at `project.html?p=address-name`. The text
  written in `projects/*.html` is only for search engines and link previews.
- Everyone can read published content. Only people in `private.admins` can change
  content or read messages. The rules are in `setup.sql`.
- `admin/vendor/` holds supabase-js 2.121.0 (MIT licence).
