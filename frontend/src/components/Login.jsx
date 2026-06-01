import React, { useState } from 'react'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    
    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields.')
      return
    }

    setLoading(true)

    // Simulate standard auth lag for micro-animations
    setTimeout(() => {
      setLoading(false)
      onLogin({ username: username.trim() })
    }, 1200)
  }

  const handleDemoLogin = () => {
    setUsername('reviewer_demo')
    setPassword('reviewer123')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-radial from-slate-950 via-slate-900 to-black p-4 relative overflow-hidden font-sans">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse pointer-events-none" style={{ animationDelay: '2s' }} />

      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center z-10">
        
        {/* Left Side: Info & Marketing */}
        <div className="text-white space-y-6 p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-tr from-purple-500 to-blue-500 p-3 rounded-xl shadow-lg shadow-purple-500/20">
              <span className="text-2xl">🤖</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Reviewer.AI
            </h1>
          </div>
          
          <h2 className="text-4xl font-bold leading-tight">
            Elevate Your Code with <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent font-extrabold">AI Code Agent</span>
          </h2>
          
          <p className="text-slate-400 text-lg">
            Reviewer.AI is a premium, real-time code auditor. It corrects bugs, optimizes performance, and identifies security issues in seconds.
          </p>

          <div className="space-y-4">
            <div className="flex items-start space-x-3 p-3 bg-slate-900/40 rounded-lg border border-slate-800/40">
              <span className="text-purple-400 text-lg mt-0.5">🔍</span>
              <div>
                <h4 className="font-semibold text-slate-200">Interactive Code Diffing</h4>
                <p className="text-sm text-slate-400">See exactly what changed with side-by-side Monaco diff viewer.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-slate-900/40 rounded-lg border border-slate-800/40">
              <span className="text-blue-400 text-lg mt-0.5">⚡</span>
              <div>
                <h4 className="font-semibold text-slate-200">Multi-Language Support</h4>
                <p className="text-sm text-slate-400">Review Javascript, Python, C++, Java, Rust, HTML, CSS, TS, and more.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 bg-slate-900/40 rounded-lg border border-slate-800/40">
              <span className="text-emerald-400 text-lg mt-0.5">🛡️</span>
              <div>
                <h4 className="font-semibold text-slate-200">Deep Diagnostics</h4>
                <p className="text-sm text-slate-400">Receive precise recommendations for performance, safety, and best practices.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl rounded-2xl p-8 space-y-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold text-white">Welcome back</h3>
            <p className="text-slate-400 text-sm">Enter your credentials to access the AI agent</p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm flex items-center space-x-2">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. reviewer_demo"
                className="w-full bg-slate-950/80 border border-slate-800 text-white rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition placeholder-slate-600"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950/80 border border-slate-800 text-white rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition placeholder-slate-600"
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-2.5 rounded-lg text-sm transition transform active:scale-95 disabled:scale-100 disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-slate-800"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-slate-900 px-2 text-slate-500">Or use a demo</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDemoLogin}
            disabled={loading}
            className="w-full bg-slate-800/40 hover:bg-slate-800/60 border border-slate-700/30 text-slate-300 py-2 rounded-lg text-xs transition"
          >
            Fill Demo Credentials
          </button>
        </div>

      </div>
    </div>
  )
}
