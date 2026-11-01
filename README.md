# AI Mystery Room

A responsive MERN application for fictional, AI-generated detective investigations. Requirements and acceptance criteria are maintained in [`spec.md`](./spec.md).

## Stack
- React, Vite, Tailwind-compatible CSS, React Router, Axios, Lucide
- Express REST API, JWT authentication, bcrypt password hashing
- MongoDB with Mongoose
- Google Gemini SDK for server-side structured mystery generation

## Local setup
1. Install Node.js 20+ and start a MongoDB instance.
2. Run `npm install` at the root, then `npm install --prefix backend` and `npm install --prefix frontend`.
3. Copy `backend/.env.example` to `backend/.env`; set `MONGODB_URI`, a random `JWT_SECRET` of at least 32 characters, and `GEMINI_API_KEY`. Add the three Cloudinary credentials to enable rendered image evidence.
4. Run `npm run dev` from the repository root.
5. Open the Vite URL shown in the terminal (default `http://localhost:5173`).

The Vite server proxies `/api` to Express on port 5000. Gemini keys are read only by the backend. No demo cases are substituted when generation is unavailable.

## Environment
See [`backend/.env.example`](./backend/.env.example). Optional `GEMINI_MODEL` chooses the Gemini model; the default is `gemini-2.5-flash`.

## Current implementation
Authentication, protected dashboard, case generation and validation, evidence review, private notes, answer submission, score, result reveal, and investigation history are implemented. Image evidence has AI-generated visual concepts; actual rendered images and CCTV video require a configured media generation/storage provider and are not represented as real media.

