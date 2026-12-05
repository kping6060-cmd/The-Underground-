THE UNDERGROUND — FRONTEND REFRESH

This package refreshes the website interface with:
- Responsive desktop and mobile layouts
- Reddit/Discord-inspired navigation and discussion feed
- Restrained black and purple palette, pink for primary create/publish actions
- iOS-inspired translucent glass surfaces and blur
- Small hover/entrance transitions and reduced-motion support
- Existing guest-authentication integration retained

FILES
index.html              Page structure
style.css               Complete responsive visual design
app.js                  Existing frontend interactions + guest auth
supabase-config.js      Your Supabase URL and publishable key

SETUP
1. Extract this ZIP.
2. Replace the corresponding files in your website repository with these files.
3. Keep supabase-config.js beside index.html and app.js.
4. IMPORTANT: if you already entered your Supabase URL and publishable key, do NOT overwrite your existing supabase-config.js with the placeholder copy in this ZIP. Keep your configured file.
5. If you have not configured Supabase yet, add your Project URL and Publishable key to supabase-config.js.
6. Commit/publish and reload the website.

IMPORTANT
- Do not put a Supabase secret/service_role key in a browser file.
- Guest sign-in is connected, but posts, comments, votes and saves are still demo/local in this frontend version. This refresh is a visual/frontend rebuild, not a claim that all features are database-backed.
- Do not promise absolute anonymity. Avoid sharing personal or identifying details.
