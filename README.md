# 🌟 SkillPath AI — Career & Skills Advisor (Hackathon MVP)

> **Upload Resume → Pick Role → Get Skill-Gap Analysis, Personalized Roadmap, Interview Prep, and Shareable Report**  
> A weekend-built AI-first career coach prototype for the II2S GenAI Hackathon.

---

## 🚀 Project Overview

**SkillPath AI** is a hackathon MVP that demonstrates an end-to-end career assistance journey in just a few clicks:  

1. **Upload Resume** — PDF / DOC / TXT (simulated parsing for prototype).  
2. **Extract Skills** — Detects professional skills & experience, classifies them (hard/soft, beginner → advanced).  
3. **Choose Target Role** — e.g., Frontend Developer, Data Analyst, Full Stack.  
4. **Gap Analysis** — Compare your current skills vs. industry role requirements.  
5. **Personalized Roadmap** — Compact 2-week learning plan with curated resources & project ideas.  
6. **Interview Prep** — Role-specific Q&A bank with concise answers.  
7. **Export & Share** — Download PDF/CSV/TXT or share the plan directly.

The prototype runs **fully client-side** (`index.html`, `app.js`, `style.css`) — no backend needed for a live demo.  

---

## 🎥 Demo Flow (3–5 minutes for Judges)

1. Upload a resume file → see **extracted skills & summary**.  
2. Select target role (e.g., *Frontend Developer*) → view **gaps**.  
3. Click *Generate Roadmap* → see 2-week **learning plan** with resources & mini-project.  
4. Show **Interview Q&A tab** with role-specific questions.  
5. Export PDF or Share plan → instant **judge-friendly wow moment**.  

---

## ✨ Features

✅ Drag & drop / upload resume files (`.pdf`, `.doc`, `.docx`, `.txt`)  
✅ Resume → Skills extractor (simulated PDF parsing + text detection)  
✅ Role Profiler (core skills, preferred skills, salary, locations)  
✅ Gap Analysis (compare user vs role requirements)  
✅ Personalized Roadmap Generator (2-week, resources, project)  
✅ Interview Question Bank (role-specific Q&A)  
✅ Export Reports (CSV, TXT, PDF via jsPDF)  
✅ Share Roadmap (Web Share API / Clipboard fallback)  
✅ Clean Responsive UI (multi-step flow with progress steps)  

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)  
- **Libraries:** jsPDF, FileReader API  
- **Data:** Static JSON role profiles, learning resources, interview Q&A  
- **Backend:** *None for MVP* (can extend with FastAPI/Express + LLM)  
- **Deployment:** GitHub Pages / Netlify / Vercel (static hosting)  

---

## 📂 Project Structure

/ (project root)
├─ index.html # Static UI (Upload → Skills → Role → Roadmap → Interview)
├─ app.js # Core logic (Skill extraction, role DB, roadmap, exports)
├─ style.css # Styling and layout
└─ README.md # Documentation


📖 Usage Guide

Upload Resume: Drop PDF/DOC/TXT → system extracts skills.
Skills Analysis: View detected skills & levels.
Role Selection: Pick a target job role → see role profile.
Gap Analysis: Highlight missing skills.
Generate Roadmap: 2-week timeline → focus topics, resources, mini-projects.
Interview Prep: Explore 10 role-specific interview questions & answers.
Export & Share: Download PDF/CSV/TXT or share plan directly.


📊 Example Data (Prototype)

Extracted Skills: React, JavaScript, Python, SQL
Target Role: Frontend Developer
Skill Gaps: Testing, Performance Optimization
Roadmap Output:
Week 1: JavaScript Testing + FreeCodeCamp course + build test suite
Week 2: Performance optimization project + Lighthouse docs


⚠️ Limitations (Prototype)
PDF/DOC parsing is simulated for demo.
No persistent user data or backend.
Static role profiles & resources (hardcoded JSON).
No real LLM integration yet.


🔮 Roadmap / Next Steps: 

🔗 Backend API (FastAPI / Express) → endpoints: /resume/analyze, /role/match, /plan/generate.
🤖 LLM Integration (Gemini / GPT) → structured JSON outputs for skills, role profiles, roadmap.
📑 Real Resume Parsing → pdfminer.six / pdf-parse.
🔐 Auth + Database → Firebase/Firestore for user sessions & saved progress.
💬 Chat Coach → Adaptive plan updates (“I only have 4 hrs/week”).
📈 Progress Tracker → Mark roadmap tasks as complete, update plan.
