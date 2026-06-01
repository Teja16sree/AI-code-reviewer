# ⚡ Quick Start (5 Minutes)

## Step 1: Get OpenAI Key (2 min)

1. Go to https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Copy the key

## Step 2: Setup Backend (1.5 min)

```bash
cd backend
npm install
```

Create `backend/.env`:

```
OPENAI_API_KEY=sk-your-key-here
PORT=5000
NODE_ENV=development
```

Start backend:

```bash
npm run dev
```

**You should see: ✅ OpenAI API key configured**

## Step 3: Setup Frontend (1.5 min)

```bash
cd frontend
npm install
npm run dev
```

**You should see: ➜ Local: http://localhost:5173/**

## Step 4: Open and Test!

Go to: http://localhost:5173

Paste some code → Click "Submit for Review" → 🎉 Get AI feedback!

---

## 🆘 Common Issues

| Issue                        | Fix                                                        |
| ---------------------------- | ---------------------------------------------------------- |
| "Cannot find module"         | `rm -rf node_modules && npm install`                       |
| Port 5000 already in use     | Change `PORT` in `.env` to 5001                            |
| "API key error"              | Verify key in `backend/.env` starts with `sk-`             |
| Frontend can't reach backend | Ensure both servers running, check proxy in vite.config.js |

---

## ✅ What You Have

- Full working code reviewer
- Real-time AI analysis
- Beautiful responsive UI
- Error handling
- Input validation
- No database needed

---

## 🚀 You're Done!

The first milestone is complete. Start using it! 🎉
