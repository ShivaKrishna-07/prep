# 🎓 Prep — Academic Resource Platform for College Students

<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/75a0ce53-c3a5-4882-afdc-6677e7701920" />

## 💡 About

I built Prep for engineering students the night before an exam, when notes are spread across group chats and past papers are hard to find. It puts notes, syllabus and previous year papers (PYQs) in one place, sorted by university (JNTUH and VBIT papers), year, branch (nine branches, CSE to EEE) and subject, with a hand-picked YouTube lecture playlist beside each subject's notes. The files live in a Google Drive folder tree that the app reads with a read-only service account, so dropping a PDF into Drive puts it on the site, with no upload screen and no redeploy. The PYQ Analyzer takes 2–10 past papers, reads them in the browser with pdf.js (and Tesseract OCR for scanned pages that have no text), and asks Gemini for the 1-mark questions and 10-mark topics that repeat most, with a count for each. There's also a Gemini study chatbot with saved chats, Clerk sign-in, and a light and dark look styled like a highlighted notebook.

## 🎤 Interview notes

**What was the hardest part?**
Reading real past papers. Many are phone scans, so the PDF has no text layer and pdf.js returns almost nothing. In `src/components/PDFTextExtractor.tsx` I check each page: if pdf.js finds fewer than 20 characters, I draw the page on a canvas at 1.5× and run Tesseract.js OCR on it, all in the browser. Then all the papers go to Gemini in one prompt.

**Tell me about a bug you hit.**
Subject links opened the wrong page. `SubjectCard` builds a relative link (`operating-systems?folderId=…`), and from `/pyqs/jntuh/2nd_year/cse` the browser resolves it to `/pyqs/jntuh/2nd_year/operating-systems`, dropping the branch. Turning on `trailingSlash: true` in `next.config.mjs` makes every URL end in `/`, so relative links land one level deeper, which also lets first-year subjects use the shared `all-branches/<subject>` path.

**What's the most interesting feature?**
Google Drive is the content system. Files sit in a folder tree (`Notes/<year>/<branch>/<subject>`, `PYQS/<college>/<year>/<branch>/<subject>`, `Syllabus/<branch>`), and server components read it through `src/app/api/drive.ts`. Each subject link carries its Drive `folderId`, so the files page makes one Drive call instead of walking the whole path again.

**Why this stack?**
Next.js 14 App Router let me read Drive inside server components, so the service-account key never reaches the browser, and keep the chat API routes in the same app. Clerk gave me sign-in without storing passwords, plus `publicMetadata` for the college, year and branch. MongoDB fits chats, which are documents holding a list of messages, and Gemini 1.5 Flash is cheap with a long context, so ten papers fit in one prompt.

**How do you keep one student's chats private?**
Every chat query filters by both the chat `_id` and the Clerk `userId` from the session (`Chat.findOne({ _id, userId })`), never by an id sent in the request body. So guessing someone else's chat id just returns 404.

**What would you improve next?**
Move the Gemini calls behind server routes: today the analyzer and chat follow-ups call Gemini from the browser with a `NEXT_PUBLIC_` key, which anyone can copy. Then ask Gemini for JSON with `responseMimeType` instead of cutting text between braces, cache the Drive listings, and add tests.

More questions, with longer answers: [INTERVIEW.md](INTERVIEW.md).

## 🗺️ Roadmap

What I'm building next, with a build guide for each feature: [FEATURES-TO-BUILD.md](FEATURES-TO-BUILD.md).


## 🚀 Project Overview

**Prep** is an academic support platform built for college students to simplify exam preparation.  
It provides **subject-wise notes, previous year question papers (PYQs), syllabus, curated video resources, and AI-powered analysis** to identify important and frequently repeated questions.

The platform aims to reduce scattered resources and bring everything under **one centralized learning system**.

## ✨ Key Highlights

- 📚 Centralized academic resources (syllabus, notes, PYQs)
- 🎥 100+ curated YouTube videos per subject
- 📂 Seamless PDF access via **Google Drive API**
- 🤖 AI-powered chatbot for student queries
- 🧠 Smart modal to analyze PYQs and highlight **important & repeated questions**
- 🎨 Clean, student-friendly UI
- 🚀 Scalable & production-ready architecture

## 🛠️ Tech Stack

### Frontend
- **Next.js**
- **Tailwind CSS**
- **TypeScript**

### Backend
- **Next.js API Routes**
- **Node.js**

### Database & APIs
- **MongoDB**
- **Google Drive API**


## Setup Instructions 💻

### 1. Clone the repository

```shell
git clone https://github.com/ShivaKrishna-07/prep.git
cd prep
```

### 2. Install Dependencies

```shell
npm install
```

### 3. Setup .env file

```js
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=...
CLERK_PUBLISHABLE_KEY=...
CLERK_SECRET_KEY=...

# Database
MONGODB_URI=...

# AI Configuration
NEXT_PUBLIC_GEMINI_API_KEY=...

# Google Drive API
ROOT_FOLDER_ID=...
CLIENT_EMAIL=...
PRIVATE_KEY=...
GOOGLE_CLOUD_CREDENTIALS=...

# Environment
NODE_ENV=development
```

### 4. Build the App 🔨

```shell
npm run build
```

### 5. Start the App 🚀

```shell
npm start
```


