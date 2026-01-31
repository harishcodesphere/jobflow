# OAuth Configuration Guide for Jobco

To enable "Continue with Google" and "Continue with LinkedIn", you need to set up OAuth applications in their respective developer portals.

## 1. Google OAuth Setup

1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project (or select an existing one).
3. Navigate to **APIs & Services** > **Credentials**.
4. Click **Create Credentials** > **OAuth client ID**.
5. Select **Web application** as the application type.
6. Name it "Jobco".
7. Under **Authorized JavaScript origins**, add:
   - `http://localhost:5173` (or your dev port)
   - `http://localhost:4173` (preview port)
8. Under **Authorized redirect URIs**, add the same URLs (or specific callback URLs if we implement full backend flow later).
9. Click **Create**.
10. Copy the **Client ID** and paste it into `H:\JOBFLOW-AI\.env` as `VITE_GOOGLE_CLIENT_ID`.

## 2. LinkedIn OAuth Setup

1. Go to the [LinkedIn Developer Portal](https://www.linkedin.com/developers/).
2. Click **Create app**.
3. Fill in the details (App Name, Page, Logo).
4. Under **Auth** tab, look for **OAuth 2.0**.
5. Copy the **Client ID** and paste it into `H:\JOBFLOW-AI\.env` as `VITE_LINKEDIN_CLIENT_ID`.
6. Under **Authorized Redirect URLs**, add your app URL.

## 3. Restart Application

After adding the keys to `.env`, restart your development server:
```bash
npm run dev
```

## Note on Security
- Never commit your `.env` file to GitHub (it is already added to `.gitignore`).
- Your OpenAI key is configured and active for AI features.
