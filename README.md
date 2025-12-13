# ClipStream - Video Clipping & Promotion Service

## Project Overview
This is a landing page and SaaS platform for a video clipping service.
- **Current State**: Functional landing page with email waitlist.
- **Tech Stack**: HTML/CSS/JS (Frontend), Node.js/Express (Local Dev), Vercel Functions (Production), Resend (Email).

## SaaS Roadmap (Next Steps)
We are transitioning to a full SaaS model.
- **Auth**: Supabase (Login/Signup pages are drafted).
- **Payments**: Stripe (Subscriptions).
- **Dashboard**: User area to view clips and usage.

## Setup Instructions
1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Environment Variables**:
    Create a `.env` file with:
    ```
    RESEND_API_KEY=re_123...
    VITE_SUPABASE_URL=...
    VITE_SUPABASE_ANON_KEY=...
    ```
3.  **Run Local Test Server**:
    ```bash
    node local_server.js
    ```

## File Structure
- `api/waitlist.js`: Vercel serverless function for emails.
- `index.html`: Main landing page.
- `login.html` / `signup.html`: Drafted auth pages (need Supabase connection).
- `supabaseClient.js`: Client initialization (needs keys).

## Handover Note
To the next AI/Developer:
We have verified the landing page and email sending.
The **next immediate task** is to finalize the **Supabase integration**.
1.  Initialize the Supabase project.
2.  Add the URL/Anon Key to `.env`.
3.  Make the Login/Signup forms functional.
