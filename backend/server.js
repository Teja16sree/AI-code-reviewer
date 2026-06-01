import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import OpenAI from 'openai'

dotenv.config()

const app = express()
const port = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb', extended: true }))

// Validation helper
const validateCode = (code) => {
  if (!code || typeof code !== 'string') {
    return { valid: false, error: 'Code must be a non-empty string' }
  }
  if (code.trim().length === 0) {
    return { valid: false, error: 'Code cannot be empty' }
  }
  if (code.length > 50000) {
    return { valid: false, error: 'Code exceeds maximum length (50KB)' }
  }
  return { valid: true }
}

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'Server is running', 
    timestamp: new Date(),
    apiConfigured: !!process.env.OPENAI_API_KEY
  })
})

// Code review endpoint
app.post('/api/review', async (req, res) => {
  try {
    const { code, language } = req.body

    // Validate input
    const validation = validateCode(code)
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error })
    }

    // Check API key
    if (!process.env.OPENAI_API_KEY) {
      console.error('Missing OPENAI_API_KEY in environment variables')
      return res.status(500).json({ error: 'Server configuration error: Missing API key' })
    }

    const langName = language || 'unspecified'
    let message

    const makeApiCall = async (modelName) => {
      return await openai.chat.completions.create({
        model: modelName,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content: `You are an expert AI code reviewer and corrector. Analyze the user's code for the programming language: "${langName}".
Correct the code, fixing any syntax errors, bugs, performance issues, security vulnerabilities, or code smell.
You MUST respond with a valid JSON object only. The JSON object must contain the following keys:
1. "correctedCode": The complete corrected code block. Do not include markdown code block syntax inside the string, just the raw code.
2. "explanation": A detailed, beautiful markdown-formatted explanation of the corrections made, categorizing them into:
   - Bugs / Errors fixed
   - Performance optimizations
   - Best practices / Code style
   - Security improvements
Keep explanations concise, clear, and actionable. Use bullet points for clarity.`,
          },
          {
            role: 'user',
            content: `Please review and correct this code:\n\n\`\`\`\n${code}\n\`\`\``,
          },
        ],
        max_tokens: 1500,
        temperature: 0.2,
      })
    }

    try {
      message = await makeApiCall('gpt-4o-mini')
    } catch (e) {
      console.log('gpt-4o-mini failed or not available, falling back to gpt-3.5-turbo. Error:', e.message)
      message = await makeApiCall('gpt-3.5-turbo')
    }

    const reviewText = message.choices[0].message.content
    
    // Parse the JSON response
    let responseObj
    try {
      responseObj = JSON.parse(reviewText)
    } catch (parseError) {
      // Fallback parsing (in case the model wraps the JSON in code blocks or does not output clean JSON)
      const cleanJson = reviewText.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim()
      try {
        responseObj = JSON.parse(cleanJson)
      } catch (secondError) {
        console.error('Failed to parse OpenAI JSON response:', reviewText)
        return res.status(500).json({ error: 'AI returned an invalid JSON structure. Please try again.' })
      }
    }

    res.json({
      success: true,
      correctedCode: responseObj.correctedCode || code,
      explanation: responseObj.explanation || 'No explanations provided.',
    })
  } catch (error) {
    console.error('Error during code review:', error.message)

    if (error.message.includes('API key') || error.status === 401) {
      return res.status(401).json({ error: 'Invalid OpenAI API key' })
    }

    if (error.status === 429) {
      return res.status(429).json({ error: 'API rate limit exceeded. Try again later.' })
    }

    if (error.status === 500) {
      return res.status(500).json({ error: 'OpenAI service error. Try again later.' })
    }

    res.status(500).json({ error: 'Failed to review code. Please try again.' })
  }
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err)
  res.status(500).json({ error: 'Internal server error' })
})

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`)
  console.log(`📝 Health check: http://localhost:${port}/api/health`)
  if (process.env.OPENAI_API_KEY) {
    console.log('✅ OpenAI API key configured')
  } else {
    console.log('⚠️  WARNING: OPENAI_API_KEY not found in .env file')
  }
})