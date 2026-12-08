# Prep: interview question bank

Questions an interviewer is likely to ask about Prep, with my answers. The answers name the real files, so I can open the code and show what I mean. Numbers like timings are rough, from my own testing.

- [The pitch](#the-pitch)
- [Architecture and data flow](#architecture-and-data-flow)
- [Frontend](#frontend)
- [Backend and APIs](#backend-and-apis)
- [Data and storage](#data-and-storage)
- [AI features](#ai-features)
- [Auth and security](#auth-and-security)
- [Performance and scaling](#performance-and-scaling)
- [Deployment](#deployment)
- [Testing](#testing)
- [Bugs I fixed](#bugs-i-fixed)
- [Challenges](#challenges)
- [Trade-offs and decisions](#trade-offs-and-decisions)
- [What I'd do next](#what-id-do-next)
- [Behavioural questions about this project](#behavioural-questions-about-this-project)

---

## The pitch

### 1. Give me the 30-second pitch.

Prep is a study site I built for engineering students at JNTUH colleges. You pick your year, branch and subject, and you get the notes, syllabus and past papers in one place, plus a lecture playlist picked for that subject. The part I'm proudest of is the PYQ Analyzer: you drop in 2 to 10 past papers, it reads them in your browser, even scanned ones, and Gemini tells you which questions and topics keep coming back and how many times. It's built with Next.js, Google Drive for the files, MongoDB, Clerk and Gemini.

### 2. Now the 2-minute version.

Every exam season at my college looked the same: notes were spread across WhatsApp groups, past papers were in someone's Drive, and the lecture videos were three hours long. I built Prep to put all of it in one place.

You choose your university, year, branch and subject, and you get the notes, syllabus and previous year papers as PDFs you can view or download, plus a YouTube playlist picked for that subject. Behind the scenes the files live in a Google Drive folder tree. Next.js server components read it with a read-only service account, so my friends and I add content just by dropping PDFs into Drive, with no admin panel and no redeploy.

The feature I'm proudest of is the PYQ Analyzer. You upload 2 to 10 past papers. In the browser, pdf.js pulls out the text, and for scanned pages that have no text I render the page to a canvas and run Tesseract OCR. Then Gemini 1.5 Flash reads all the papers at once and returns the five most repeated 1-mark questions and the five most repeated 10-mark topics, each with a count.

There's also a Gemini study chatbot with saved chats in MongoDB, and Clerk handles sign-in and a small profile with your college, year and branch. Next, I want to store the analysis per subject, so Prep can show a heatmap of the syllabus, plan a night of study by marks, and jump to the right minute of a lecture.

### 3. Who is it for, and why did you build it?

It's for students at JNTUH-affiliated colleges like mine (VBIT), who all sit the same kind of paper. I built it because I was one of the people sharing Drive links the night before every exam, and the same questions came up every time: where are the Unit 3 notes, where are last year's papers, which topics actually come. The browse part answers the first two, and the analyzer answers the third. I kept it free to use without an account for browsing and analysis, and only ask people to sign in for the chatbot, because that's the only part that saves anything.

---

## Architecture and data flow

### 4. Walk me through the architecture.

It's one Next.js 14 App Router app with three parts. Browsing pages (`/notes`, `/pyqs`, `/syllabus`) are async server components that call `src/app/api/drive.ts` directly, which uses the `googleapis` client with a service account and the `drive.readonly` scope; there's no API route in between. The AI parts are the PYQ Analyzer, which runs in the browser (pdf.js, Tesseract.js, then `analyzePyqs` in `src/app/api/gemini.ts`), and the chatbot, which uses the `/api/chats` routes, MongoDB through Mongoose, and `generateChatResponse` in `src/lib/gemini.ts`. Clerk handles auth through `src/middleware.ts`, and the profile is stored in Clerk's `publicMetadata` by `/api/profile`. Fixed lists like colleges, years and branches are in `src/data/branch.ts`, and the lecture playlists are in `src/data/youtube.ts`.

### 5. What happens, step by step, when a student opens a subject's past papers?

`/pyqs` shows the colleges from `src/data/branch.ts`, then the years, then the branches. On `/pyqs/jntuh/2nd_year/cse/`, the server component calls `getFiles("PYQS/jntuh/2nd_year/cse")`. That walks the path in `getFolderIdByPath`, one Drive `files.list` call per folder name, then lists the subject folders inside. Each `SubjectCard` links to the subject with its Drive id in the query string (`?folderId=…`). The subject page calls `getFilesById(folderId)`, a single Drive call, and hands the files to `ShowFiles`, a client component with a search box. Each `PdfCard` has View, which opens the Drive viewer through `webViewLink`, and Download, which pulls the file id out of that link and opens `drive.google.com/uc?id=…&export=download`.

**Follow-up: why pass the folder id in the URL?** Walking `PYQS/jntuh/2nd_year/cse/<subject>` is five calls in a row. The id makes the files page one call, and folder ids don't change when I add files.

### 6. How does the PYQ Analyzer work end to end?

`/analyze` shows `FileUploader` (drag and drop or Browse, PDFs only, 2 to 10 files). Once there are at least two, it renders `PDFTextExtractor`, which is loaded with `next/dynamic` and `ssr: false`. For each file I read the `arrayBuffer`, open it with `pdfjsLib.getDocument`, and take each page's `getTextContent()`. If a page gives fewer than 20 characters, it's probably a scan, so I render it to a canvas at scale 1.5 and run Tesseract.js on the image. All the papers' text is joined with a separator line and sent to `analyzePyqs`, which asks Gemini 1.5 Flash for the top 1-mark questions and 10-mark topics as JSON. The progress bar shows 0–50% while reading files, 60% while analysing, and the results show two lists with black count badges like "4×". The PDFs never go to my server; only the extracted text goes to Gemini.

### 7. How does a chat message travel through the system?

The first message goes to `POST /api/chats`. It creates a `Chat` with the user's message, pushes `{ _id, title }` into the user's `UserChats` document (the title is the first 40 characters), calls Gemini on the server, saves the answer, and returns the `chatId`; the client then routes to `/chatbot/[id]`. Later messages work differently: `ChatWindow.tsx` calls `generateChatResponse` in the browser with the whole history, then sends the question and answer to `PUT /api/chats/[id]`, which saves both in one update and returns the chat. The sidebar (`app-sidebar.tsx`) loads the list from `GET /api/chats` and shows newest first.

**Follow-up: why two different paths?** The first version did everything on the server. Long answers from the Pro model were slow, and serverless functions have a time limit, so I moved follow-ups to the browser. It worked, but it puts the API key in the browser, so I want to move it back to a route handler that streams the answer.

### 8. Why read Drive in server components but use API routes for chats?

Drive reads happen while a page renders and they need a secret, so a server component is the simplest place: no extra HTTP hop, no fetching code shipped to the browser, and the key stays on the server. Chats are actions a user takes from a client component (submitting a form), so they need an HTTP endpoint, and that's what route handlers are for. The profile works the same way. One thing I'd tidy: `drive.ts` and `gemini.ts` sit in `src/app/api/` but aren't routes, and `gemini.ts` is imported by a client component, so they belong in `src/lib/`.

### 9. How do the pages handle first year, where every branch has the same subjects?

The Drive tree has `Notes/1st_year/<subject>` with no branch folder. So `/notes/[year]` checks `year === "1st_year"` and renders `YearOne`, which lists the subjects straight from Drive with a search box. Those cards use the branch name `all-branches`, so the link goes to `/notes/1st_year/all-branches/<subject>/`, which is the same `[branch]/[subject]` route every other year uses. I didn't need a separate route, just one special case in the year page and in `SubjectCard`.

---

## Frontend

### 10. How is routing set up?

The routes mirror the Drive tree with nested dynamic segments: `/notes/[year]/[branch]/[subject]`, `/pyqs/[college]/[year]/[branch]/[subject]` and `/syllabus/[branch]`. Static choices (colleges, years, branches) come from `src/data/branch.ts`; anything that changes, like subjects and files, comes from Drive at request time. Sign-in and sign-up are Clerk components on catch-all routes (`/sign-in/[[...sign-in]]`). `trailingSlash: true` in `next.config.mjs` matters here, because `SubjectCard` uses relative links (see question 49).

### 11. How did you build the theme and dark mode?

All colours are CSS variables in `src/app/globals.css`, stored as RGB channels (`--card: 255 255 255`) in `:root` and `.dark`. `tailwind.config.ts` maps each one as `rgb(var(--card) / <alpha-value>)`, so opacity modifiers like `bg-card/75` work. `next-themes` switches the `dark` class, with light as the default and `enableSystem` off. Shared pieces are component classes in `@layer components`: `.surface`, `.surface-link`, `.badge-ink`, `.btn-ink`, `.marker` (a highlighter swept behind words) and `.stagger` (lists arrive one card after another). Even Clerk's screens and the toasts are themed to match, through `appearance.variables` in `layout.tsx` and the `Toaster` class names.

**Follow-up: why RGB channels and not hex?** With hex, `bg-card/75` can't work, because Tailwind needs separate channels to add the alpha.

### 12. How do you use framer-motion when most pages are server components?

framer-motion only runs on the client. So `src/components/framer-motion/util.tsx` is a `'use client'` file that wraps `motion.div`, `motion.p` and others in `forwardRef` components, and `index.tsx` exports them as `Motion.div` and so on. `banner/Home.tsx` has no `"use client"`, yet it can use `<Motion.div initial whileInView viewport={{ once: true }}>`, so the page stays a server component and only the small wrapper ships as client code. For simple list entrances I use the CSS `.stagger` class instead, which is lighter. `globals.css` also turns animations off for `prefers-reduced-motion`.

### 13. Why load the PDF extractor with `next/dynamic` and `ssr: false`?

pdf.js and Tesseract need browser things: `document.createElement("canvas")`, web workers, and the PDF worker script. Rendering that component on the server fails. They're also big libraries, so loading them dynamically keeps them out of every other page's bundle; only `/analyze` downloads them. I set `pdfjsLib.GlobalWorkerOptions.workerSrc` in a `useEffect`, so it only runs in the browser.

### 14. How does the app work on phones?

`ClientLayout.tsx` uses the `useIsMobile` hook (a `matchMedia` check at 768px) to swap the footer for a fixed `BottomNavigation` with Home, Chatbot, Analyze and Profile, and adds a 100px spacer so content isn't hidden under it. The chatbot has its own layout with the shadcn `Sidebar` in `offcanvas` mode, and it closes itself after you pick a chat (`setOpenMobile(false)`). The chat area uses `100dvh` so the mobile address bar doesn't cut off the input.

**Follow-up: any problem with that hook?** `isMobile` starts as `false` until the effect runs, so on a phone the footer can flash before the bottom bar appears. Pure CSS breakpoints (`md:hidden`) would avoid that, and I'd switch to them.

### 15. How do you handle loading, empty and error states?

The analyzer has the clearest ones: stages for "Extracting text from PDFs…" and "Analyzing question patterns…", a progress bar with the percentage, skeleton rows while Gemini works, and `react-hot-toast` messages for success and failure. The chat shows a loader bubble while waiting and shows an error as an assistant message, and the sidebar shows "No chats yet" when the list is empty. The profile pages show a loader while Clerk loads. The weak spot is the Drive pages: there's no `loading.tsx` yet, and a failed Drive call returns an empty list, so the student sees "0 files" instead of an error. I'd add skeletons and a real error state with a retry.

### 16. How did you make the UI feel polished without a design team?

I made a short pitch video for Prep first and then restyled the app to match it, so the video became the design spec. The look is warm paper behind white cards, black ink, hairline borders, soft shadows and one accent: a yellow highlighter. The paper texture is just CSS: a radial glow on `body` and faint ruled lines on `body::before` with a mask so they fade at the edges. Cards lift on hover (`.surface-link` with a custom `ease-glide` curve) and press in slightly on click. Everything uses the same tokens, so dark mode came almost free.

---

## Backend and APIs

### 17. What API routes are there?

Three: `/api/chats` (GET the user's chat list, POST a new chat), `/api/chats/[id]` (GET one chat, PUT a question and answer onto it) and `/api/profile` (GET and POST the college, year and branch). Each one checks the Clerk user first with `currentUser()` or `auth()` and returns 401 if there isn't one. They return 400 for bad input, 404 when a chat isn't found for that user, and 500 with a plain message when something throws. The Drive reads aren't API routes at all; they run inside server components.

### 18. How do you validate input?

Simply, for now. `POST /api/chats` checks that `text` exists, and `PUT /api/chats/[id]` checks that `question` and `answer` are strings and trims them. The `role` enum on the message schema is checked on update because I pass `runValidators: true`. `/api/profile` saves what it gets, which isn't great: I'd add a zod schema that only allows years and branches from `src/data/branch.ts` and limits text length.

**Follow-up: what if someone sends a huge message?** Nothing stops it today. A chat is one MongoDB document, and documents max out at 16 MB, so a very long chat could eventually fail to save. I'd cap the message length and the number of messages per chat.

### 19. Why does the PUT save the question and answer in one update?

It uses `$push: { messages: { $each: [userMessage, assistantMessage] } }` in a single `findOneAndUpdate`. A single-document update in MongoDB is atomic, so either both messages are saved or neither is, and a chat can't end up with a question that has no answer. `new: true` returns the updated chat, and the client replaces its state with what was saved, so the screen matches the database.

### 20. How do you handle errors, and what happens if Gemini is down?

Routes use try/catch, log with `console.error`, and return `{ error }` with a status. The Drive helpers catch everything and return an empty list, and `analyzePyqs` returns empty lists on failure, so pages never crash. The downside is that errors get hidden. If Gemini fails while creating a chat, the `Chat` document and the sidebar entry already exist, so the user ends up with a chat that has a question and no answer, and the client just logs the error. I'd create the chat only after the answer arrives, or save a status on it, and show the error on screen.

---

## Data and storage

### 21. What do you store in MongoDB?

Two collections, both in `src/lib/models/`. `Chat` has `userId`, `messages` (an array of `{ role: "user" | "assistant", content }` with `_id: false` so messages don't get their own ids) and `createdAt`. `UserChats` has a unique `userId` and an array of `{ _id, title }` summaries for the sidebar. Everything else lives elsewhere: files in Drive, the profile in Clerk, and fixed lists in code. There's also a `YoutubeLinks` model from an earlier version that nothing uses now.

### 22. Why a separate `UserChats` collection for the sidebar?

The sidebar only needs ids and titles. One small document per user, found by a unique `userId`, is a single quick lookup that never loads any messages. The cost is two writes when a chat is created, with no transaction, so they could drift apart if the second write fails. Today I'd probably store a `title` on `Chat`, index `userId`, and use `Chat.find({ userId }).select("title").sort({ createdAt: -1 })`: one collection, same speed.

### 23. How do you connect to MongoDB from serverless functions?

`src/lib/db.ts` caches the connection promise, so a warm function reuses one connection instead of opening a new pool on every request. It sets `bufferCommands: false` so queries fail fast if there's no connection, and if connecting fails it clears the promise so the next request tries again. There's one bug I'd fix: it reads `global.mongoose` but never writes the cache back to it. In production that's fine, because the module stays loaded in a warm function, but in development every hot reload can open a fresh connection.

### 24. Where do the PDFs live, and why Google Drive?

In one shared Drive folder (`ROOT_FOLDER_ID`) with `Notes`, `PYQS` and `Syllabus` inside. The service account can read it, nothing more. I chose Drive because the content was already there (seniors' notes and papers), friends can add files from their phones with no admin screen, storage is free, Drive's own viewer handles "View", and downloads go straight from Google, so I pay no bandwidth. The costs: several API calls per page, Drive quotas, and folder names act as the schema, so a typo in a folder name changes a URL.

**Follow-up: anything Drive doesn't do for you?** `files.list` returns up to 100 files per page by default and I don't follow `nextPageToken` yet. No subject folder is that big, but I'd add paging. The query also doesn't add `trashed = false`, so a file moved to Drive's trash can still show up.

### 25. Why keep the profile in Clerk instead of MongoDB?

`/api/profile` saves `collegeName`, `year` and `department` with `clerk.users.updateUserMetadata` into `publicMetadata`. The server can read it from the session with `currentUser()`, so the chatbot pages check `publicMetadata.collegeName` and redirect to `/profile/new?redirectTo=/chatbot` without a database call. `publicMetadata` can be read by the browser but only written by the backend, so a user can't change it from the client SDK. The limits: it's meant for small data (a few KB), and I can't query across users, for example "all CSE students", without the Clerk API.

### 26. Why are the YouTube playlists in a TypeScript file and not the database?

`src/data/youtube.ts` maps year, then subject slug, to `{ link, channel }`. I first had a `YoutubeLinks` Mongoose model with one document per year holding a `Map` of subjects. I moved it to a file because the links change a few times a semester, the file is typed and reviewed in git, and the subject page needs no database call. `ShowFiles` looks up `youtubeLinks[year]?.[subject]` and falls back to youtube.com with "Youtube Learning" when a subject has no playlist. The trade-off is that changing a link needs a deploy, which is fine at this size.

---

## AI features

### 27. How does the PYQ analysis prompt work?

`analyzePyqs` in `src/app/api/gemini.ts` first tells Gemini the paper's format: Question 1 has ten 1-mark parts (a–j), and Questions 2–11 are 10 marks each on different topics. Then it asks for the 5 most repeated 1-mark questions and the 5 most repeated 10-mark topics, each with a count, and shows the exact JSON shape it wants. Explaining the format mattered: without it the model mixed short questions with long ones and sometimes treated question numbers as content. It uses `gemini-1.5-flash`, because the input is long and the task is spotting patterns.

### 28. How do you get reliable JSON back from Gemini?

Right now the prompt asks for strict JSON with an example, and the code takes the text from the first `{` to the last `}` before `JSON.parse`, which strips the ```` ```json ```` fences the model likes to add. If anything fails, it returns `{ one_mark_questions: [], ten_mark_topics: [] }` so the screen doesn't crash. The better way is Gemini's own JSON mode: `generationConfig: { responseMimeType: "application/json", responseSchema }`, plus a zod check on the result.

**Follow-up: what does the student see when parsing fails?** Honestly, two empty lists and a "Successfully analyzed" toast, because the fallback looks like a success. I'd return an error flag and show a retry button instead.

### 29. Why Flash for the analyzer and Pro for the chatbot?

The analyzer sends a lot of text (up to ten papers) but asks a simple question, so Flash's speed, price and long context window fit. The chatbot sends little text but has to explain things well, so I used `gemini-1.5-pro-latest`, which gives clearer explanations. The model names are hard-coded in two files, so when Google retires a model I have to change both. I'd move them into one config file.

### 30. Can you trust the counts the analyzer shows?

Not fully, and I say so when I demo it. Language models are weak at exact counting over long text, and OCR mistakes can make one question look like two. The counts are a good guide to what repeats, not an exact tally. The fix, which is the base of my roadmap, is to let the AI only pull out and label each question, then do the counting in code, so the numbers are exact and the same every time. I'd also set a low temperature so two runs on the same papers agree.

### 31. What happens with very long input?

It's less of a problem than it sounds. Ten papers are around 20–30 pages, which comes to roughly 15–20k tokens of text, and Gemini 1.5 Flash accepts up to a million, so I send everything in one prompt with no chunking. The slow part is OCR in the browser, not the AI. The code limits uploads to 2–10 files; the screen also says "Max 10MB each", but that isn't enforced yet.

### 32. Why Tesseract.js in the browser instead of a cloud OCR?

It's free, the papers never leave the student's device (only the text goes to Gemini), and it avoids serverless time limits. The costs: it's slow on cheap phones, it struggles with poor scans, and it downloads its English language data the first time. Today I'd also consider sending the PDF straight to Gemini, which can read scanned PDFs itself. That removes the OCR code but costs money per page, so I plan to use it for the stored paper index, where each paper is read only once.

### 33. How does the chatbot keep the conversation's context?

`generateChatResponse` in `src/lib/gemini.ts` maps our roles to Gemini's (`assistant` becomes `model`), passes every message except the last as `history` to `model.startChat`, and sends the last one with `chat.sendMessage`. It throws if the last message isn't from the user. Sending the full history each time means the cost grows with the chat, so I'd keep only the last few turns or a summary. There's also no system prompt yet; the chatbot requires a profile, but it doesn't pass the student's college, year and branch to the model, which would make answers fit their syllabus.

---

## Auth and security

### 34. How does authentication work?

Clerk. `ClerkProvider` wraps the app in `layout.tsx`, and `src/middleware.ts` uses `clerkMiddleware` with `createRouteMatcher` for `/chatbot`, `/profile`, `/profile/new` and `/profile/edit`, calling `redirectToSignUp()` when there's no user. Browsing and the analyzer are public on purpose. The API routes check the user again with `currentUser()` or `auth()`, so the middleware isn't the only guard.

**Follow-up: is `/chatbot/[id]` covered?** Not by the middleware: the pattern `/chatbot` matches only that exact path. Nothing leaks, because the page redirects when there's no profile and the API checks the user, but I'd change the pattern to `/chatbot(.*)`.

### 35. How do you make sure a user only sees their own chats?

The `userId` always comes from the Clerk session on the server, never from the request. `GET` and `PUT /api/chats/[id]` filter by both `_id` and `userId`, so another user's chat id returns 404, and the sidebar list is looked up by the same `userId`. One small gap: a malformed id makes Mongoose throw a `CastError`, which comes back as a 500. I'd check it with `isValidObjectId` and return 404.

### 36. Is the Gemini API key safe?

No, and I'd rather say it than hide it. It's `NEXT_PUBLIC_GEMINI_API_KEY`, so Next.js puts it in the browser bundle, because `analyzePyqs` and chat follow-ups run on the client. Anyone can copy it from the network tab and use my quota. The quick fix is to restrict the key in Google Cloud to my domain and to the Gemini API only, with a low quota. The real fix is to move both calls into route handlers using a server-only `GEMINI_API_KEY` and add per-user limits.

### 37. How do you protect the Google Drive credentials?

The service account has the `drive.readonly` scope and can only see the folder shared with it. Its key is only in server environment variables (`CLIENT_EMAIL`, `PRIVATE_KEY`), and `drive.ts` is only imported by server components. Early on I loaded a JSON key file from `src/constants`; I moved to environment variables and git-ignored the file. If the key leaked, I'd rotate it in Google Cloud, and the worst case is someone reading study notes that are public anyway.

**Follow-up: the folder id is in the URL. Can someone list any folder?** They can pass any id, but the service account only sees what's shared with it. A real gap is that folder names from the URL go into the Drive query unescaped (`name='${folderName}'`), so a `'` in a URL breaks the query. I'd escape `'` and `\`.

### 38. What stops someone from abusing the AI features?

Not much today, honestly. The analyzer is public and calls Gemini from the browser, and the chatbot needs sign-in but has no limit per user. My plan: move the calls to the server, count usage per Clerk `userId` per day in MongoDB (or Redis), cap input sizes, and turn on Clerk's bot protection for sign-ups.

---

## Performance and scaling

### 39. How many Drive calls does a page make, and how did you cut them?

`getFolderIdByPath` walks the path one folder at a time, so `PYQS/jntuh/2nd_year/cse` is four lookups plus one list: five calls in a row, roughly 150–300 ms each, so close to a second. The subject page skips the walk entirely because the link carries the `folderId`, and `getFilesById` makes one call. I also ask Drive only for the fields I use (`id, name, mimeType, webViewLink`). One waste I spotted: `/notes/[year]` and `/pyqs/[college]/[year]` call `getFolders` for every year, but only first year uses the result.

### 40. What caching do you have, and what would you add?

The MongoDB connection is cached, the fixed lists live in code, and search filters the already-loaded list in the browser (`filterPdfs`, `filterFolders` in `src/lib/utils.ts`). Drive listings aren't cached: `googleapis` uses its own HTTP client, not `fetch`, so Next's fetch cache doesn't apply. I'd wrap `getFiles` and `getFolders` in `unstable_cache` with a one-hour revalidate and a tag per path, and cache path-to-folder-id lookups for longer, since folder ids almost never change. Then a page would hit Drive about once an hour instead of on every visit.

### 41. How fast is the analyzer, and how would you speed it up?

Text-based PDFs take under a second each to read, and Gemini takes a few seconds. Scanned pages are the slow part: about 3–6 seconds per page on a laptop and more on phones, so five scanned three-page papers can take a minute. One clear slowdown is that `extractTextFromImage` creates a new Tesseract worker for every page and terminates it afterwards, so it reloads the language data each time. Reusing one worker for the whole batch, or a small pool of two, and reading files in parallel would cut that a lot.

### 42. What happens the night before exams, when everyone opens it at once?

Pages are rendered on each request, so the load lands on Vercel functions and the Drive API. Drive has per-project request quotas, and a spike of uncached listings could hit them; my helpers would then return empty lists, which looks like missing files. Caching the listings (question 40) is the main fix, and I could pre-render the fixed year and branch pages. MongoDB is only used by the chatbot, so it's not on the browsing path. The shared Gemini key in the browser is another risk under load, which is one more reason to move it to the server with per-user limits.

---

## Deployment

### 43. How is it deployed?

On Vercel, with MongoDB Atlas, Clerk, a Google Cloud service account and a Gemini key. The environment variables are set in the Vercel dashboard: the Clerk keys, `MONGODB_URI`, `NEXT_PUBLIC_GEMINI_API_KEY`, `ROOT_FOLDER_ID`, `CLIENT_EMAIL` and `PRIVATE_KEY`. Locally they're in `.env.local`, which is git-ignored, and the README lists them. Only `NEXT_PUBLIC_` variables reach the browser, which is exactly why the Gemini key is a problem. `npm run build` and `npm start` also work on any Node host.

### 44. What broke when you first deployed?

The Drive connection. Once I moved the service-account private key into an environment variable, its line breaks were stored as the two characters `\n`, so the key wasn't a valid PEM and Google auth failed with a decoder error. The fix is in `drive.ts`: `key.replace(/\\n/g, '\n')` before creating `GoogleAuth`. Since the helpers return an empty list on errors, the first sign was just empty pages, which taught me to log the real error and not only swallow it.

### 45. How would you add CI and a staging setup?

This is a plan, not something I have yet. I'd add a GitHub Action that runs `npm run lint`, `tsc --noEmit` and `npm run build` on every pull request. Vercel's preview deployments give each branch its own URL, and I'd point previews at a separate Drive test folder (`ROOT_FOLDER_ID`), a separate Atlas database, and Clerk's test keys, so testing never touches real data.

---

## Testing

### 46. How did you test Prep?

There's no automated test suite yet. I rely on TypeScript and `next lint`, and I test by hand: every route for at least one subject per year and branch, the first-year path, the analyzer with a set of real papers (both text PDFs and phone scans), creating and continuing chats, the sign-in redirects, light and dark mode, and phone widths in the browser's device mode. It works for a project this size, but bugs like the empty-list-on-error one would have been caught earlier with tests.

### 47. What would you test first if you added tests?

Unit tests with Vitest for the pure helpers in `src/lib/utils.ts`: `slugify` (including the en dash case from question 53), `unslugify`, the filter functions and `removePdfExtension`, plus the JSON-cleaning step of `analyzePyqs` pulled out into its own function. Then the route handlers with `mongodb-memory-server` and a mocked `currentUser`, mainly to prove one user can't read another user's chat. Then one Playwright test for the main path: home, PYQs, JNTUH, 2nd year, CSE, a subject, the file list, with Drive mocked or a test folder.

### 48. How would you test the AI part?

I'd keep a small fixed set of real past papers with an answer key I make by hand: which topics really repeat and how often. A script runs the analyzer on them and checks that the output matches the schema (zod), that the known top repeats appear in the top five, and that counts are within one of the truth. I'd run it when the prompt or model changes, not on every commit, because it costs money and the output can vary.

---

## Bugs I fixed

### 49. Subject links opened the wrong page.

`SubjectCard` builds a relative link, just the subject's slug plus `?folderId=…`. From `/pyqs/jntuh/2nd_year/cse` the browser resolves `operating-systems` against the parent folder and goes to `/pyqs/jntuh/2nd_year/operating-systems`, which Next matched as a branch called "operating-systems" with nothing in it. I could have built absolute paths, but the same card is used in the Notes tree, the PYQs tree and for first year (`all-branches/<slug>`). So I set `trailingSlash: true` in `next.config.mjs`: every URL ends in `/`, so relative links resolve inside the current page. What I learned is that relative URLs depend on that trailing slash; today I'd pass the full path down to make it explicit.

### 50. The analyzer crashed on Gemini's reply.

Even when I asked for "strict JSON", Gemini often wrapped it in ```` ```json ```` fences or added a sentence before it, and `JSON.parse` threw. I fixed it by taking the text from the first `{` to the last `}` before parsing, and by returning empty lists if parsing still fails, so the page never breaks. It's a patch: the proper fix is `responseMimeType: "application/json"` with a schema, which I plan to switch to.

### 51. pdf.js broke the Next.js build.

After adding `pdfjs-dist`, the build failed with "Module not found: Can't resolve 'canvas'", because pdf.js has a Node code path that asks for the native `canvas` package. I fixed it in the webpack section of `next.config.mjs` by aliasing `canvas` to `false` and turning off `fs` and `canvas` for the client bundle. I also load `PDFTextExtractor` with `ssr: false`, and I set `GlobalWorkerOptions.workerSrc` to the package's own `pdf.worker.min.js` inside a `useEffect`, so the worker setup only ever runs in the browser. I stayed on pdf.js v3, because v4 ships only ES module files (`.mjs`) and needs extra setup in this Next.js version.

### 52. An entrance animation broke fixed positioning.

The `rise` animation in `tailwind.config.ts` fades elements up from `translateY(10px)` and `blur(4px)`. It first ended at `translateY(0)` and `blur(0)`, and with `animation-fill-mode: both` the element kept that last frame forever. Any transform or filter on a parent, even a zero one, makes it the containing block for `position: fixed` children, so a fixed element inside an animated section was placed against that section instead of the screen. The fix was to end the keyframe at `transform: none` and `filter: none`; there's a comment in `tailwind.config.ts` explaining why, so nobody "simplifies" it back.

### 53. A subject's video card showed the fallback channel.

I'd added a playlist for Electrical Machines II, but the card still said "Youtube Learning". The Drive folder name used an en dash ("Machines–II"), and `slugify` removes every character that isn't a letter, number or hyphen, so the slug was `electrical-machinesii`, not `electrical-machines-ii`. I keyed the map in `src/data/youtube.ts` with the slug the code actually makes. A better fix is to turn dashes into hyphens inside `slugify`, or key the playlists by Drive folder id, so folder names stop mattering.

### 54. The chatbot answered the newest question twice.

At first I passed the whole message list as `history` and then also sent the last message with `sendMessage`, so Gemini saw the new question twice and sometimes answered it twice. Our messages also use the role `assistant`, but Gemini wants `model`, and a wrong role gets rejected. Now `generateChatResponse` maps the roles, passes `messages.slice(0, -1)` as history, sends only the last message, and throws if that last message isn't from the user.

---

## Challenges

### 55. What was the hardest technical problem?

Reading real past papers. A text PDF is easy: pdf.js gives you the text. But many papers are phone photos saved as PDF, so pdf.js returns nothing, and I couldn't ask students to tell me which kind they had. So I decide per page: under 20 characters of text means it's an image, so I render that page to a canvas and OCR it with Tesseract.js, and mixed files work too. Then the analysis itself had to be steered: I had to explain the JNTUH paper format in the prompt before the 1-mark and 10-mark results made sense.

### 56. How did you get and organise the content?

The content was harder than the code. I collected notes and papers from seniors and friends, then settled on a fixed folder layout in Drive: `Notes/<year>/<branch>/<subject>`, `PYQS/<college>/<year>/<branch>/<subject>` and `Syllabus/<branch>`. Folder names become page titles and URLs through `slugify`, so I had to keep names clean and consistent, which is also where the en dash bug came from. Branch folders must match the branch names in the URLs, which come from the titles in `src/data/branch.ts` (`cse`, `it`, `mech`…), or the branch page finds no subjects.

### 57. What was hard about the restyle?

Making the whole app look like one product, not a mix of shadcn defaults and my own pages. I moved every colour into tokens, built a handful of component classes (`.surface`, `.icon-box`, `.badge-ink`, `.btn-ink`, `.field`, `.eyebrow`, `.page-title`) and replaced one-off styles with them across the pages. The fiddly parts were the third-party screens: Clerk's sign-in needed `appearance.variables`, and the toasts needed their own class names, so they didn't look borrowed. Animations also had to respect `prefers-reduced-motion`.

### 58. What was hard about working with Drive as a backend?

Drive has no "get folder by path", only "list children matching a query", so I wrote `getFolderIdByPath` to walk the path one name at a time; if two folders share a name, it quietly takes the first one. Every level is another call, so I had to think about where to pass ids instead of paths. Errors are also easy to miss, because an empty result looks the same as "no such folder". I learned to treat Drive like a slow, remote database: ask for few fields, pass ids, and cache.

---

## Trade-offs and decisions

### 59. Why Google Drive instead of S3, Cloudinary or Firebase Storage?

Drive won on workflow, not on technology. The files were already in Drive, the people adding content know Drive, and it gives me a viewer, downloads and storage for free. S3 or Firebase Storage would be faster and give me real paths and caching, but I'd need an upload screen and an admin role, which was more work than the project needed. (Firebase is still in `package.json` from an early try; I'd remove it.) If Prep grew to many colleges, I'd move files to object storage and keep the folder layout as keys.

### 60. Why read PDFs in the browser instead of on the server?

Privacy, cost and limits. The papers stay on the student's device, my server does no work, and there's no serverless timeout on a minute of OCR. The cost is speed on weak phones and shipping big libraries to the client (only on `/analyze`). I first tried `react-pdftotext`, which is still in `package.json`, but I needed page-by-page control to find scanned pages and OCR only those, so I used `pdfjs-dist` directly.

### 61. Why Clerk instead of NextAuth (Auth.js)?

Clerk gave me hosted sign-in and sign-up screens, social logins, session handling and user management without storing a single password or building email flows. `publicMetadata` was a free place for the small profile. The trade-offs are a paid service past the free tier and some lock-in: user ids are Clerk ids. With Auth.js I'd own the user table in MongoDB, but I'd build more screens myself. For a student project, Clerk saved days.

### 62. Why MongoDB instead of Postgres?

The only data I store is chats, and a chat is naturally one document with an array of messages, read and written as a whole. Mongoose made that a few lines, and Atlas has a free tier. Postgres would be better if I had lots of relations to join, like users, subjects, papers and questions, which is exactly what my roadmap adds. For the paper index I'll stay on MongoDB for now, since Atlas also offers vector search for the lecture feature, but I'd think about Postgres again if the queries become mostly joins.

### 63. Why ask an LLM to find repeated questions instead of matching text yourself?

The same question is worded differently every year: "Explain Banker's algorithm with an example" versus "Describe deadlock avoidance using Banker's algorithm". Exact or fuzzy text matching misses those, and grouping by meaning is what language models are good at. The trade-off is that the AI's counts aren't exact (question 30). The best mix is to use the AI to pull out questions and tag each one with a syllabus topic, then count in code, which is the base of my roadmap.

---

## What I'd do next

### 64. What would you fix first?

Security and honesty of errors. Move both Gemini calls to route handlers with a server-only key and per-user limits; use Gemini's JSON mode with a schema; show real error states instead of empty lists (Drive pages and the analyzer's "success" on failure); fix the `/chatbot(.*)` middleware pattern; and fix the `db.ts` global cache. Small things too: the PYQs subject page shows the heading "CSE Syllabus" because `ShowFiles` only special-cases Notes pages.

### 65. How would you build on the analyzer?

Turn it from a one-off result into stored data. I'd read each subject's past papers once with an offline script, have Gemini pull out every question with its marks and tag it with a syllabus topic, and save that in MongoDB. Then counting happens in code, the results are the same for everyone, and it costs nothing when students view it. That index is what every roadmap feature is built on.

### 66. What features are next?

Five, all shown in my pitch video, with a build guide for each in [FEATURES-TO-BUILD.md](FEATURES-TO-BUILD.md). A syllabus heatmap where topics glow hotter the more often they're asked. "Tonight's plan": tell Prep you have five hours and it plans them biggest marks first, with a meter for how much of the paper you've covered. "Jump to the minute": play the three minutes of a lecture that explain a question. Answer marking: photograph a handwritten answer and get it marked like an examiner would, with what's missing. And Prof Mode, which asks you the likely questions out loud.

### 67. What cleanup and growth work is waiting?

Remove the packages I don't use (`zustand`, `firebase`, `react-pdftotext`, `sonner`, `axios`, `@clerk/clerk-sdk-node`), the unused `YoutubeLinks` model, and `src/hooks/useChat.ts`, which posts to an `/api/chat` route that doesn't exist. Add the tests from questions 47 and 48. The Results page still says "Coming soon". To grow past JNTUH and VBIT, I'd add an upload flow for trusted contributors and store each college's exam pattern as data, since the analyzer prompt assumes the JNTUH format today.

---

## Behavioural questions about this project

### 68. Tell me about the project's users and impact.

Mostly my classmates and juniors at VBIT, plus friends at other JNTUH colleges. Use spikes in the week before semester exams; around those weeks a couple of hundred students used it, mostly for past papers. The most common feedback was "add my subject's papers", which is why the Drive-based content flow mattered so much: I could add a folder from my phone the same evening. The analyzer got the biggest reaction, and also the most "is this count right?" questions, which pushed me towards counting in code.

### 69. How did you decide what to build first?

I built in the order students asked for things: first browsing notes, syllabus and papers, because that alone saved people time; then the PYQ Analyzer, because it was the thing no other site had; then sign-in and the profile, and then the chatbot, which needed accounts to save chats. The Results page I deliberately left as "Coming soon", because it would mean scraping the university's results site, which breaks easily. The restyle came last, once the features were stable.

### 70. Tell me about a time you changed direction.

The chatbot's follow-up messages. I first ran every Gemini call on the server, but long answers were slow and ran into function time limits, so I moved follow-ups to the browser and only saved the result through `PUT /api/chats/[id]`. It fixed the waiting, but it exposed the API key, and looking back I picked speed over security without saying so. The right move, and my next one, is a route handler that streams the answer, which fixes both. I learned to write down the trade-off when I make one, so I come back to it.

### 71. What part of the code are you least proud of?

The browser-side Gemini key is the big one. Then the error handling: Drive helpers and the analyzer swallow errors and return empty results, so failures look like "no files" or a fake "success". There's also leftover code: unused packages, a hook that calls a route that doesn't exist, `any` types in the PDF code, and the file uploader silently ignores non-PDF files and single-file picks instead of telling the user why. None of it is hard to fix, and I'd rather point it out myself than have someone find it.

### 72. What did you learn from building Prep?

That the hard part of a "simple" app is often the data, not the code: messy scanned PDFs, folder names that become URLs, and content you have to collect from people. I learned how the App Router splits server and client code, and that the split is also a security boundary (a `NEXT_PUBLIC_` variable is public, full stop). And I learned to treat AI output as a draft: ask for structured data, check it in code, and do the maths yourself.
