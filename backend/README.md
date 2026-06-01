# AI Code Reviewer - Backend Setup

## Prerequisites

- Node.js (v16 or higher)
- OpenAI API key

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

3. Add your OpenAI API key to `.env`:

```
OPENAI_API_KEY=sk-...your-key-here...
```

4. Start the server:

```bash
npm run dev
```

The server will run on `http://localhost:5000`

## API Endpoints

### POST /api/review

Submit code for review

**Request:**

```json
{
  "code": "your code here"
}
```

**Response:**

```json
{
  "review": "AI review response here"
}
```

### GET /api/health

Health check endpoint
