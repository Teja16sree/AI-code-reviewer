# AI Code Reviewer - Complete Setup Guide

## 🎯 Project Overview

A full-stack application that uses OpenAI's API to review code in real-time. Built with React + Vite (Frontend) and Express.js (Backend).

## 📋 Prerequisites

- **Node.js**: v18 or higher ([Download](https://nodejs.org))
- **npm**: v9 or higher (comes with Node.js)
- **OpenAI API Key**: Get from [OpenAI Platform](https://platform.openai.com/api-keys)

---

## 🚀 Quick Start

### 1️⃣ **Get OpenAI API Key**

1. Go to https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Copy the key (starts with `sk-`)
4. Save it securely - you'll need it for step 3

### 2️⃣ **Setup Backend**

```bash
cd backend
npm install
```

Create `.env` file in backend folder:

```env
OPENAI_API_KEY=sk-your-actual-key-here
PORT=5000
NODE_ENV=development
```

Test the backend:

```bash
npm run dev
```

You should see:

```
🚀 Server running on http://localhost:5000
✅ OpenAI API key configured
```

### 3️⃣ **Setup Frontend**

```bash
cd frontend
npm install
```

The `.env` file is already set up. No changes needed.

Test the frontend:

```bash
npm run dev
```

You should see:

```
VITE v4.3.0  ready in 123 ms

➜  Local:   http://localhost:5173/
```

---

## 🎮 Running Both Servers

**Option 1: Two Terminal Tabs**

Terminal 1 (Backend):

```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):

```bash
cd frontend
npm run dev
```

Then open: http://localhost:5173

**Option 2: One Terminal (Install concurrently)**

```bash
npm install -g concurrently
```

In root directory, run:

```bash
concurrently "cd backend && npm run dev" "cd frontend && npm run dev"
```

---

## 📁 Project Structure

```
ai-code-reviewer/
├── backend/
│   ├── server.js              # Express server + OpenAI integration
│   ├── package.json           # Backend dependencies
│   ├── .env                   # API keys (don't commit!)
│   ├── .env.example           # Template for .env
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx            # Main React component
│   │   ├── App.css            # Tailwind styles
│   │   ├── index.jsx          # React entry point
│   │   └── index.css          # Global styles
│   ├── index.html             # HTML template
│   ├── vite.config.js         # Vite configuration
│   ├── tailwind.config.js     # Tailwind configuration
│   ├── package.json           # Frontend dependencies
│   ├── .env                   # Frontend env vars
│   └── .eslintrc.cjs          # ESLint rules
│
└── README.md (this file)
```

---

## 🔌 API Endpoints

### Health Check

```
GET /api/health
Response: { status: "Server is running", apiConfigured: true }
```

### Code Review

```
POST /api/review
Request:  { code: "your code here" }
Response: { review: "AI review...", success: true }
```

---

## 🧪 Testing

### 1. Check Backend Health

```bash
curl http://localhost:5000/api/health
```

### 2. Test Code Review API

```bash
curl -X POST http://localhost:5000/api/review \
  -H "Content-Type: application/json" \
  -d '{"code":"function hello(){console.log(\"hi\")}"}'
```

### 3. Use the Web UI

- Go to http://localhost:5173
- Paste some code
- Click "Submit for Review"
- See AI response

---

## ⚠️ Troubleshooting

### "Cannot find module" errors?

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json  (Mac/Linux)
rmdir /s node_modules && del package-lock.json  (Windows)
npm install
```

### "EADDRINUSE: address already in use :::5000"?

Port 5000 is already in use. Either:

```bash
# Kill the process using port 5000, or
# Change PORT in backend .env to 5001
```

### "API key error" in response?

1. Check .env file exists in backend folder
2. Verify key starts with `sk-`
3. Ensure key has proper permissions on OpenAI dashboard
4. Check API key isn't expired

### Frontend can't reach backend?

1. Verify both servers are running
2. Check backend URL in frontend (should be http://localhost:5000)
3. Make sure no firewall is blocking

---

## 📦 Build for Production

### Frontend Build

```bash
cd frontend
npm run build
```

Output in `frontend/dist/`

### Deploy

The frontend can be deployed to Vercel, Netlify, etc.
The backend can be deployed to Heroku, Railway, etc.

---

## 🔒 Security Notes

- **Never commit** `.env` files with real API keys
- Use `.env.example` template for documentation
- Add `.env` to `.gitignore` (already done)
- Rotate API keys regularly

---

## 📞 Support

If something doesn't work:

1. Check terminal output for error messages
2. Verify OpenAI API key is valid
3. Ensure both servers are running
4. Check firewall/antivirus isn't blocking ports

---

## 📝 Next Steps After First Milestone

Potential enhancements:

- [ ] Add code syntax highlighting with Monaco Editor
- [ ] Save review history to database
- [ ] Add user authentication
- [ ] Support multiple programming languages
- [ ] Add review sharing functionality
- [ ] Implement review templates
- [ ] Add performance metrics

---

**Happy Coding! 🎉**
