# Supabase setup for bbcprintz

This README explains how to set up Supabase and deploy the site to Vercel.

1) Create a Supabase project (free tier is fine).
2) Open the SQL editor and run `db/init.sql` in this repo (creates orders, workers, messages tables).
3) In Supabase > Storage, create a public bucket named `attachments`.
4) In your Vercel project (or local .env), set these environment variables:

- SUPABASE_URL = your project URL
- SUPABASE_ANON_KEY = your anon (public) key
- SUPABASE_SERVICE_ROLE_KEY = service_role key (secret)
- NEXT_PUBLIC_SUPABASE_URL = same as SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY = same as SUPABASE_ANON_KEY
- ENABLE_PAYSTACK = "true" when PAYSTACK_SECRET_KEY is set
- PAYSTACK_SECRET_KEY = (set when available)

5) Deploy to Vercel: connect GitHub repo, set env vars in Vercel dashboard, and deploy.

Notes:
- Attachments are stored in the `attachments` bucket and a public URL is returned.
- Paystack integration is left as a placeholder until you set `PAYSTACK_SECRET_KEY` and enable `ENABLE_PAYSTACK`.
