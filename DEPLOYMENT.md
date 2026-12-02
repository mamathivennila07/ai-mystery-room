# Deployment guide

This is a monorepo with a Vite single-page frontend and a long-running Express API. The instructions below use Vercel for the frontend, Render for the API, and MongoDB Atlas for the database.

## 1. Prepare the repository

1. Run `npm run build` from the repository root. The frontend build should complete successfully.
2. Make sure `.env` files and `node_modules` are not staged. The root `.gitignore` already excludes them; never commit `backend/.env`.
3. Push the project to a GitHub repository.

## 2. Prepare MongoDB Atlas

1. In Atlas, make sure the cluster is active.
2. Create a database user for this application. Copy the application connection string from Atlas; it should start with `mongodb+srv://`.
3. Leave a note of the database username/password and database name. URL-encode special characters in the username or password before using them in the connection string.
4. You will add the Render service's outbound IP ranges to the Atlas IP Access List in step 3. Atlas only accepts connections from addresses in this list.

## 3. Deploy the backend to Render

1. In Render, create **New → Web Service** and connect the GitHub repository.
2. Set **Root Directory** to `backend`.
3. Set **Build Command** to `npm ci` and **Start Command** to `npm start`.
4. Set the health check path to `/api/health`.
5. Create the service. In its details page open **Connect → Outbound** and copy the listed outbound IP ranges.
6. In Atlas, open **Security → Network Access** and add those Render outbound IP ranges. Keep this list as narrow as your hosting setup allows.
7. In Render's service environment settings, add:

   | Variable | Value |
   | --- | --- |
   | `NODE_ENV` | `production` |
   | `MONGODB_URI` | Atlas application connection string |
   | `JWT_SECRET` | A new, random secret with at least 32 characters |
   | `GEMINI_API_KEY` | Your Gemini API key |
   | `CLIENT_ORIGIN` | `https://<your-frontend>.vercel.app` |
   | `GEMINI_MODEL` | Optional; defaults to `gemini-2.5-flash` |
   | `GEMINI_IMAGE_MODEL` | Optional; defaults to `gemini-3.1-flash-image` |
   | `CLOUDINARY_CLOUD_NAME` | Optional; needed for stored generated images |
   | `CLOUDINARY_API_KEY` | Optional; needed for stored generated images |
   | `CLOUDINARY_API_SECRET` | Optional; needed for stored generated images |

   Do not set `PORT`; Render provides it. `MONGODB_DNS_SERVERS` is optional. Leave it unset initially so Render's resolver is used; set it only if the Render logs show SRV lookup failures.
8. Save the environment settings and redeploy. Open `https://<your-backend>.onrender.com/api/health`; it should return `{"status":"ok","service":"ai-mystery-room-api"}`.

## 4. Deploy the frontend to Vercel

1. In Vercel, add a project and import the same GitHub repository.
2. Set **Root Directory** to `frontend`.
3. Use the Vite framework preset. Set **Install Command** to `npm ci`, **Build Command** to `npm run build`, and **Output Directory** to `dist` if Vercel does not fill them automatically.
4. Add the environment variable `VITE_API_URL` with the full API base URL, including `/api`, for example `https://<your-backend>.onrender.com/api`. This value is public frontend configuration; do not put secrets here.
5. Deploy. `frontend/vercel.json` provides the rewrite required for React Router deep links.

## 5. Connect the production origins

1. Copy the deployed Vercel production domain.
2. In Render, set `CLIENT_ORIGIN` to that exact origin (scheme and hostname, no trailing slash). Separate multiple allowed origins with commas if you add a custom domain.
3. Save and redeploy the Render service. Vercel environment changes also require a new deployment to take effect.

## 6. Verify the live application

1. Open the Vercel URL and confirm the landing page loads.
2. Register an account, sign in, and confirm the dashboard opens.
3. Create a case and check that it appears in the investigation room and dashboard.
4. Submit an answer and confirm the result page reveals the solution only after submission.
5. Check Render logs if a request fails. Common causes are an incorrect Atlas URI, missing Atlas IP access entry, missing Gemini key, or a `CLIENT_ORIGIN` mismatch.
6. Generated image evidence requires all three Cloudinary variables. Without them, cases remain playable and show their fictional visual descriptions/prompts.

## 7. Updates after deployment

Push changes to the connected Git branch. Render and Vercel will build and deploy from their respective root directories. If you change environment variables, redeploy the affected service so the new values are used.
