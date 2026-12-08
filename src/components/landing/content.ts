// The landing's words in one place, in the pitch film's voice: plain, short, the night before an exam. No numbers
// we can't stand behind; the counts inside the pictures are the film's example subject.

export const NAV = [
  { label: "Features", href: "#tonight" },
  { label: "Library", href: "#library" },
  { label: "The film", href: "#film" },
  { label: "FAQ", href: "#faq" },
  { label: "Demo", href: "/demo" },
];

/** The library's three shelves, linked to the app's real pages */
export const SHELVES = [
  { title: "Notes", line: "Every unit, as PDFs", href: "/notes" },
  { title: "Syllabus", line: "What the exam can ask", href: "/syllabus" },
  { title: "Past papers", line: "Previous years' papers", href: "/pyqs" },
];

export const BRANCHES = ["CSE", "IT", "CSD", "CSC", "CSM", "Mech", "Civil", "ECE", "EEE"];

export const FAQ = [
  {
    q: "What is Prep?",
    a: "A study app for engineering students. Notes, syllabus and past papers for your university, your branch and your subject, all in one place, and AI that tells you what your exam keeps asking.",
  },
  {
    q: "Which universities and branches are in it?",
    a: "Past papers for JNTUH and VBIT. Notes and syllabus for nine branches: CSE, IT, CSD, CSC, CSM, Mech, Civil, ECE and EEE, from 1st year to 4th.",
  },
  {
    q: "Do I need an account?",
    a: "Not to read. Notes, syllabus and past papers open without one, and so does the PYQ Analyzer. Sign in to use the chatbot and keep your chats.",
  },
  {
    q: "How does Prep find the most repeated questions?",
    a: "Give the PYQ Analyzer 2 to 10 past papers as PDFs. It reads them in your browser, scanned pages too, and AI lists the 1-mark questions and 10-mark topics that come back most, with how often each one came.",
  },
  {
    q: "What can I use today?",
    a: "Notes, syllabus, past papers, the lecture playlists, the PYQ Analyzer and the chatbot. The syllabus heatmap, tonight's plan, jump-to-the-minute, answer marking and Prof Mode are new, and coming to Prep next.",
  },
  {
    q: "Does it work on my phone?",
    a: "Yes. Prep works in any browser, on your phone or your laptop, in light or dark.",
  },
];

export const FILM = {
  src: "/media/prep-film.mp4",
  poster: "/media/prep-film-poster.jpg",
  length: "1:03",
};
