# MentorLagbe (Client)

**Purpose:** MentorLagbe is a smart tuition and mentorship platform. Tutors post tuition batches, admins approve them, students search, apply and track status, and both roles can upgrade to a Pro plan with Stripe.

- **Live site:** https://YOUR-CLIENT-URL
- **Server repo:** https://github.com/YOUR-NAME/mentorlagbe-server
- **Admin:** admin@mentorlagbe.com / Admin@123
- **Tutor (free):** tutor1@mentorlagbe.com / Tutor@123 | **Tutor (Pro):** tutor4@mentorlagbe.com / Tutor@123
- **Student:** student@mentorlagbe.com / Student@123

## Key features
- Role-based sign up and sign in (BetterAuth + JWT), optional Google login
- Home: hero with search, 6 latest approved tuitions, pricing, how it works, top subjects, stats, testimonials, scroll animations
- Browse: server-side search, subject / class level / mode filters, pagination, skeleton loaders
- Tuition details with student-only apply form, duplicate protection, save for later, reviews and ratings
- Student, Tutor and Admin dashboards (collapsible sidebar, stats cards, full CRUD, approvals, transactions)
- Direct image upload (ImgBB through the server), Stripe monthly Pro plans (Tutor $15, Student $10)
- Dark / Light theme, toast notifications, custom 404 and error pages, fully responsive

## Run locally
```
npm install
cp .env.local.example .env.local     # set API_URL to your server
npm run dev
```
`.env.local` only needs `API_URL` (the Express server). Next.js proxies `/api` to it, so login cookies are first-party.

## Deploy (Vercel)
Add the environment variable `API_URL=https://your-server-url` in Vercel, then deploy.

## npm packages
next, react, react-dom, better-auth, react-hot-toast, react-icons, tailwindcss, @tailwindcss/postcss, daisyui, @fontsource-variable/bricolage-grotesque, @fontsource-variable/plus-jakarta-sans
