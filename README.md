# VARNI CLINIC (વર્ણી ક્લિનિક) Website

Modern, bilingual (English & Gujarati) healthcare website for **Dr. Ravi Kalapara** (`B.H.M.S., C.C.H., N.C.H. • Reg. No. G-36273`) at **Shyamdham Chowk, Nana Varachha, Surat, Gujarat**.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase** (with an automatic, clearly labelled local **Demo Mode** when Supabase credentials are not yet configured).

## Features Included

- **Bilingual English / Gujarati Switching** with `Plus Jakarta Sans` and `Noto Sans Gujarati` fonts.
- **All Clinic Pages**: Home, About Doctor, About Clinic, General Healthcare, Skin & Hair Care, Child Healthcare, Homoeopathic Consultation, Home Visit, Online Consultation, Book Appointment, Health Blog (+ Article Reader), Contact Us, Privacy Policy, and Admin Dashboard.
- **Ethical Medical Presentation**: No fabricated doctor photos, no fake patient reviews, no fake appointment data, and no guaranteed cure claims.
- **Transparent Fees**: Clinic (₹50), Online (₹100), Home Visit (₹300), Emergency Visit (₹500), with beyond-6 km notice and hospital emergency (108) disclaimer.
- **Appointment Request System**: Clearly distinguishes **Appointment Requests** from **Confirmed Appointments**, includes WhatsApp pre-filled booking message integration, and a **Laboratory Test Booking Enquiry** form.
- **Admin Dashboard (`/admin`)**: Manage appointments (Confirm/Cancel/Complete/Delete), lab enquiries, clinic opening hours, contact & WhatsApp numbers, consultation fees, services, health articles, approved testimonials, and original logo/doctor/clinic photo uploads.
- **Local SEO**: Metadata, Open Graph, dynamic `sitemap.xml`, `robots.txt`, and `MedicalClinic` / `Physician` JSON-LD structured data for Nana Varachha, Surat.

## Running Locally (Demo Mode)

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Without Supabase env variables, the app automatically runs in **Demo Mode**:
- Data persists locally in `.data/clinic-store.json` (gitignored).
- Uploaded images save locally in `public/uploads/` (gitignored).
- Admin login URL: `http://localhost:3000/admin`
- Default local demo password: `varni-demo-2026` (override via `ADMIN_DEMO_PASSWORD` in `.env.local`).

## Connecting Real Supabase (Recommended for Production)

1. Create a new project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in Supabase and run the entire script in `supabase/schema.sql`.
3. In **Authentication → Users**, create your admin email/password account.
4. Copy the user's UUID and grant admin role in SQL Editor:
   ```sql
   insert into public.admin_profiles (user_id, email, role)
   values ('YOUR_AUTH_USER_UUID', 'your-email@example.com', 'admin');
   ```
5. Copy `.env.example` to `.env.local` (or add these in Vercel Environment Variables):
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

## Deploying to Vercel & Connecting a Custom Domain

1. Push this project folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repository.
3. Add the environment variables from `.env.example` under **Project Settings → Environment Variables**.
4. Click **Deploy**.
5. To connect your custom domain (e.g., `varniclinic.com`):
   - Go to **Settings → Domains** in your Vercel project.
   - Enter your domain and click **Add**.
   - In your domain registrar (GoDaddy, Namecheap, Hostinger, etc.), add the DNS `A` record (`76.76.21.21`) and `CNAME` record (`www` → `cname.vercel-dns.com`) shown by Vercel.
   - Vercel automatically provisions free HTTPS/SSL certificates once DNS propagates.
6. Set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in Vercel env vars and redeploy so `sitemap.xml` and `robots.txt` use your live domain.
