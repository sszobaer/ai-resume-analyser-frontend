## AI Resume Analyzer – Frontend

This repository contains the frontend application for the **AI Resume Analyzer**, built with Next.js.

It provides a clean and interactive interface for users to upload resumes, add job descriptions, and view AI-powered analysis results.

---

## 🚀 Features

* Modern and responsive UI
* Resume upload interface
* Job description management
* AI analysis visualization
* Job fit score display
* Real-time feedback with toast notifications

---

## 🛠 Tech Stack

* Next.js (App Router)
* React
* TypeScript
* Tailwind CSS
* Axios
* React Hook Form
* Zod (Validation)
* React Toastify

---

## 🧱 Architecture

```
User (Browser)
      ↓
Next.js Frontend
      ↓ (Axios API Calls)
Spring Boot Backend
```

---

## ⚙️ Prerequisites

* Node.js (v18 or higher)
* npm or yarn

---

## 📦 Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/sszobaer/ai-resume-analyser-frontend.git
cd Frontend/ai-resume-analyzer-frontend
```

---

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

---

### 3. Configure Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:9090
```

---

### 4. Run the Application

```bash
npm run dev
```

The frontend will run at:

```
http://localhost:3000
```

---

## 🧑‍💻 Usage

1. Create a user
2. Upload a resume (PDF, DOCX, or Image)
3. Add a job description
4. Run the analysis
5. View:

   * Job Fit Score
   * AI-generated recommendations

---

## ⚠️ Troubleshooting

### API Connection Issues

* Ensure backend server is running
* Verify `NEXT_PUBLIC_API_URL`

### Slow Analysis Response

* AI processing may take 10–20 seconds
* The system uses polling for updates

### File Upload Issues

* Ensure supported formats (PDF, DOCX, Image)

---

## 🚧 Limitations

* No authentication system implemented
* Depends on backend availability
* No offline support

---

## 🔮 Future Improvements

* Authentication UI (Login/Register)
* Dashboard with analytics
* Resume history tracking
* Improved loading states and UX
