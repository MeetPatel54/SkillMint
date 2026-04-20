# SkillMint

SkillMint is an AI-powered interview preparation platform that helps candidates understand how well they match a job, identify missing skills, prepare faster, and generate an improved resume.

It combines a modern SaaS-style React frontend with an Express + MongoDB backend and Google Gemini-powered report generation.

## Features

- Upload a resume or provide a self-description
- Paste a job description and generate a live interview report
- View a match score with supporting role-fit signals
- Explore missing skills by severity and impact
- Follow a 5-day preparation plan
- Practice technical and behavioral interview questions
- Download an AI-generated tailored resume PDF
- Create an account, log in, and access report history
- Use a responsive dashboard with dark mode

## Tech Stack

### Frontend

- React 19
- Vite
- React Router
- Tailwind CSS v4
- Framer Motion
- Axios

### Backend

- Node.js
- Express
- MongoDB + Mongoose
- JWT cookie auth
- Multer
- Google GenAI SDK
- Puppeteer
- pdf-parse
- Zod

## Project Structure

```text
SkillMint/
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   ├── .env
│   ├── package.json
│   └── server.js
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## How It Works

1. A user registers or logs in.
2. The frontend sends the job description plus either:
   - a PDF resume, or
   - a self-description
3. The backend parses the resume if provided.
4. Gemini generates:
   - a match score
   - technical questions
   - behavioral questions
   - skill gaps
   - a 5-day prep plan
   - a job title
5. The report is stored in MongoDB and shown in the dashboard.
6. The user can later generate and download a tailored resume PDF.

## Environment Variables

Create `Backend/.env` with:

```env
GOOGLE_GENAI_API_KEY=your_google_genai_api_key
JWT_SECRET=your_jwt_secret
MONGO_URI=your_mongodb_connection_string
FRONTEND_URL=http://localhost:5173
```

Optional frontend variable:

Create `Frontend/.env` if your backend is not running on `http://localhost:3000`.

```env
VITE_API_BASE_URL=http://localhost:3000
```

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd interview-ai-yt-main
```

### 2. Install backend dependencies

```bash
cd Backend
npm install
```

### 3. Install frontend dependencies

```bash
cd ../Frontend
npm install
```

## Running Locally

Open two terminals.

### Terminal 1: Start the backend

```bash
cd Backend
node server.js
```

The API will run on:

```text
http://localhost:3000
```

### Terminal 2: Start the frontend

```bash
cd Frontend
npm run dev
```

The app will run on:

```text
http://localhost:5173
```

## Available Scripts

### Frontend

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

### Backend

```bash
npm run dev
node server.js
```

## Main API Routes

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/logout`
- `GET /api/auth/get-me`

### Interview Reports

- `POST /api/interview/`
- `GET /api/interview/`
- `GET /api/interview/report/:interviewId`
- `POST /api/interview/resume/pdf/:interviewReportId`

## Product Screens

- Dashboard
- Resume Analyzer
- Match Score
- Skill Gap
- Preparation Plan
- Interview Prep
- Resume Enhancer
- Profile
- Features
- Pricing

## Current Notes

- Resume parsing currently supports PDF uploads.
- Authentication uses HTTP cookies with JWT.
- Reports are stored per user in MongoDB.
- The frontend is fully connected to the backend and no longer relies on dummy report data for the main flow.

## Troubleshooting

### MongoDB connection error

Check that `MONGO_URI` is valid and your network allows access to the cluster.

### Gemini API error

Check that `GOOGLE_GENAI_API_KEY` is set correctly in `Backend/.env`.

### Frontend cannot talk to backend

Make sure:

- backend is running on port `3000`
- frontend is running on port `5173`
- `FRONTEND_URL` matches the frontend origin
- `VITE_API_BASE_URL` is correct if you changed backend host/port

### `nodemon` fails with `EMFILE`

Run the backend with:

```bash
node server.js
```

instead of `npm run dev`.

## Future Improvements

- Route-level code splitting to reduce frontend bundle size
- Better loading and failure recovery around AI generation
- Resume upload support for DOCX
- Better report filtering and search in history
- Production deployment config
- Automated tests for frontend and backend

## License

This project is currently unlicensed. Add a license if you plan to publish or distribute it.
