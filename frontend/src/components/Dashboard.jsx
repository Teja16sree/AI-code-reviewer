import React, { useState, useEffect } from 'react'
import Editor, { DiffEditor } from '@monaco-editor/react'
import axios from 'axios'

const LANGUAGES = [
  { id: 'javascript', name: 'JavaScript', extension: 'js' },
  { id: 'typescript', name: 'TypeScript', extension: 'ts' },
  { id: 'python', name: 'Python', extension: 'py' },
  { id: 'java', name: 'Java', extension: 'java' },
  { id: 'cpp', name: 'C++', extension: 'cpp' },
  { id: 'rust', name: 'Rust', extension: 'rs' },
  { id: 'html', name: 'HTML', extension: 'html' },
  { id: 'css', name: 'CSS', extension: 'css' },
]

const SAMPLE_CODE = {
  javascript: `// Buggy JavaScript Code
function processUsers(users) {
  for (var i = 0; i < users.length; i++) {
    var user = users[i];
    
    // Bug 1: Loose equality comparison
    if (user.status == "active") {
      
      // Bug 2: Potential crash if user.profile is undefined
      console.log("Processing " + user.profile.name);
      
      // Bug 3: Scope pollution & callback issues using var
      setTimeout(function() {
        console.log("Logged in: " + user.name);
      }, 100);
    }
  }
  
  // Bug 4: Memory leak - unregistered global variable
  tempData = users;
  
  // Bug 5: No return statement
}`,
  typescript: `// Buggy TypeScript Code
interface User {
  id: number;
  name: string;
  email?: string;
}

function sendEmail(user: User, message: string) {
  // Bug: Not checking if email exists (can be undefined)
  const recipient = user.email.toLowerCase();
  
  // Type issue: assigning wrong type
  let status: boolean = "pending";
  
  console.log(\`Sending to \${recipient}: \${message}\`);
}`,
  python: `# Buggy Python Code
import os

def query_user_profile(connection, user_id):
    # Bug 1: SQL Injection vulnerability
    query = "SELECT * FROM profiles WHERE id = '" + user_id + "'"
    cursor = connection.cursor()
    cursor.execute(query)
    
    # Bug 2: Resource leak - cursor not closed
    return cursor.fetchone()

def process_file(filepath):
    # Bug 3: File resource leak - open() without with/close
    f = open(filepath, 'r')
    data = f.read()
    # Bug 4: Division by zero risk
    average = len(data) / 0
    return average
`,
  java: `// Buggy Java Code
import java.util.List;

public class UserManager {
    private List<String> users;

    public void printUsers() {
        // Bug 1: Potential NullPointerException
        for (int i = 0; i <= users.size(); i++) { // Bug 2: IndexOutOfBoundsException (<= instead of <)
            System.out.println(users.get(i));
        }
    }

    public boolean compareStrings(String a, String b) {
        // Bug 3: Comparing strings with == instead of .equals()
        return a == b;
    }
}`,
  cpp: `// Buggy C++ Code
#include <iostream>
#include <vector>

void processRawPointer() {
    int* data = new int[100];
    
    // Bug 1: Out of bounds access
    data[100] = 50; 
    
    std::cout << "Data at index 0: " << data[0] << std::endl;
    
    // Bug 2: Memory leak - missing delete[] data
}

int main() {
    processRawPointer();
    return 0;
}`,
  rust: `// Buggy Rust Code
fn main() {
    let mut numbers = vec![1, 2, 3];
    
    // Bug 1: Borrow checker issue - borrowing as mutable inside loop
    for num in &numbers {
        if *num == 2 {
            numbers.push(4); 
        }
    }
    
    // Bug 2: Out of bounds panic
    println!("Element: {}", numbers[10]);
}`,
  html: `<!-- Bad HTML Code -->
<div>
  <h1>AI Code Reviewer
  <!-- Bug: Unclosed elements, wrong nesting -->
  <p>Submit your code and see <b>AI agent corrections</p></b>
  
  <!-- Bug: Duplicate ID -->
  <input type="text" id="username" />
  <input type="text" id="username" />
  
  <!-- Bug: Missing alt attribute on image -->
  <img src="logo.png">
</div>`,
  css: `/* Bad CSS Code */
.card {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  /* Bug: Duplicate declaration */
  background-color: #f3f3f3;
  
  /* Bug: Invalid property name */
  font-weightness: bold;
  
  /* Bug: Missing unit */
  margin: 20;
}`
}

export default function Dashboard({ user, onLogout, theme, onToggleTheme }) {
  const [selectedLang, setSelectedLang] = useState('javascript')
  const [code, setCode] = useState(SAMPLE_CODE.javascript)
  const [correctedCode, setCorrectedCode] = useState('')
  const [explanation, setExplanation] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('diff') // 'diff' or 'explanation'
  const [hasResult, setHasResult] = useState(false)

  // Sync sample code when language changes, if the editor is empty or matches previous sample
  const handleLangChange = (e) => {
    const lang = e.target.value
    setSelectedLang(lang)
    setCode(SAMPLE_CODE[lang] || '')
  }

  const loadSample = () => {
    setCode(SAMPLE_CODE[selectedLang] || '')
  }

  const handleReview = async () => {
    if (!code.trim()) {
      setError('Please write or paste some code first.')
      return
    }

    setLoading(true)
    setError('')
    setHasResult(false)

    try {
      const res = await axios.post('/api/review', {
        code,
        language: selectedLang
      }, {
        timeout: 45000,
        headers: { 'Content-Type': 'application/json' }
      })

      if (res.data && res.data.success) {
        setCorrectedCode(res.data.correctedCode)
        setExplanation(res.data.explanation)
        setHasResult(true)
        setActiveTab('diff') // Default to diff viewer
      } else {
        setError('Server did not return a valid review response.')
      }
    } catch (err) {
      const errMsg = err.response?.data?.error || err.message || 'An error occurred during code analysis.'
      setError(errMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300 font-sans">
      
      {/* Header navbar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-tr from-purple-600 to-blue-600 p-2 rounded-lg text-white">
            <span className="text-xl">🤖</span>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              Reviewer.AI
            </h1>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-widest uppercase">
              AI Auditor Agent
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <span className="hidden md:inline-flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-full text-xs text-slate-600 dark:text-slate-300 border border-slate-200/50 dark:border-slate-700/50">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Agent online</span>
            <span className="text-slate-400 dark:text-slate-500">|</span>
            <span className="font-semibold text-slate-800 dark:text-white">{user?.username}</span>
          </span>

          {/* Theme switcher */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition duration-200 flex items-center justify-center cursor-pointer"
            title="Toggle theme"
          >
            {theme === 'dark' ? (
              <span className="text-lg">☀️</span>
            ) : (
              <span className="text-lg">🌙</span>
            )}
          </button>

          {/* Logout */}
          <button
            onClick={onLogout}
            className="px-4 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition duration-200 shadow-sm shadow-red-600/10 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 overflow-hidden">
        
        {/* Left column: Code editor & Language Selection */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Language:</span>
              <select
                value={selectedLang}
                onChange={handleLangChange}
                className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.id} value={lang.id}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={loadSample}
              className="text-xs text-purple-600 dark:text-purple-400 font-semibold hover:underline flex items-center space-x-1 cursor-pointer"
            >
              <span>🔄 Load Sample Buggy Code</span>
            </button>
          </div>

          {/* Editor Container */}
          <div className="flex-1 min-h-[350px] relative">
            <Editor
              height="100%"
              language={selectedLang}
              value={code}
              onChange={(value) => setCode(value || '')}
              theme={theme === 'dark' ? 'vs-dark' : 'light'}
              options={{
                fontSize: 14,
                minimap: { enabled: false },
                lineNumbers: 'on',
                wordWrap: 'on',
                scrollBeyondLastLine: false,
                automaticLayout: true,
                padding: { top: 12 }
              }}
            />
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {code.length} characters
            </span>
            
            <button
              onClick={handleReview}
              disabled={loading || !code.trim()}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-slate-400 disabled:to-slate-400 text-white font-bold px-6 py-2.5 rounded-lg text-sm transition transform active:scale-95 disabled:scale-100 shadow-lg shadow-purple-600/10 cursor-pointer"
            >
              {loading ? (
                <span className="flex items-center space-x-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Auditing...</span>
                </span>
              ) : (
                <span className="flex items-center space-x-1">
                  <span>✨</span>
                  <span>Analyze & Correct</span>
                </span>
              )}
            </button>
          </div>
        </section>

        {/* Right column: Results (Placeholder, Loader, Diff, or Explanations) */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm flex flex-col overflow-hidden">
          
          {/* Tabs header when result is ready */}
          {hasResult && !loading && (
            <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-2 gap-2">
              <button
                onClick={() => setActiveTab('diff')}
                className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition ${
                  activeTab === 'diff'
                    ? 'bg-white dark:bg-slate-800 text-purple-600 dark:text-purple-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/40'
                }`}
              >
                🔄 Difference (Before vs After)
              </button>
              <button
                onClick={() => setActiveTab('explanation')}
                className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition ${
                  activeTab === 'explanation'
                    ? 'bg-white dark:bg-slate-800 text-purple-600 dark:text-purple-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/40'
                }`}
              >
                📋 AI Recommendations
              </button>
            </div>
          )}

          {/* Core Panel Content */}
          <div className="flex-1 flex flex-col min-h-[350px] relative overflow-hidden">
            
            {/* 1. Placeholder empty state */}
            {!hasResult && !loading && !error && (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-50/50 dark:bg-slate-900/30">
                <div className="w-16 h-16 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-600 text-3xl mb-4 animate-bounce">
                  ⚡
                </div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">
                  Ready for review
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm">
                  Write or paste code in the left editor, select your language, and click "Analyze & Correct" to summon the auditor.
                </p>
              </div>
            )}

            {/* 2. Loading state */}
            {loading && (
              <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-50/50 dark:bg-slate-900/30">
                <div className="relative w-24 h-24 mb-6">
                  {/* Outer spinning ring */}
                  <div className="absolute inset-0 rounded-full border-4 border-purple-500/20 border-t-purple-500 animate-spin" />
                  {/* Inner neon scanner ball */}
                  <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 blur-sm opacity-80 animate-pulse" />
                  <div className="absolute inset-6 rounded-full bg-slate-900 flex items-center justify-center text-2xl">
                    🔍
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">
                  Analyzing Code
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm animate-pulse">
                  AI Agent is correcting bugs & optimizing complexity...
                </p>
                
                {/* Visual scanner bar */}
                <div className="w-48 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full mt-6 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full animate-[shimmer_1.5s_infinite]" style={{ width: '40%' }} />
                </div>
              </div>
            )}

            {/* 3. Error state */}
            {error && !loading && (
              <div className="flex-1 p-6 flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 flex items-center justify-center text-xl mb-4">
                  ❌
                </div>
                <h4 className="text-base font-bold text-red-600 dark:text-red-400 mb-1">
                  Analysis Failed
                </h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm text-center max-w-md">
                  {error}
                </p>
                <button
                  onClick={handleReview}
                  className="mt-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 px-4 py-2 rounded-lg text-xs font-semibold transition"
                >
                  Retry Analysis
                </button>
              </div>
            )}

            {/* 4. Results ready - Tab: Diff Editor */}
            {hasResult && !loading && !error && activeTab === 'diff' && (
              <div className="flex-1 w-full h-full relative">
                <DiffEditor
                  height="100%"
                  language={selectedLang}
                  original={code}
                  modified={correctedCode}
                  theme={theme === 'dark' ? 'vs-dark' : 'light'}
                  options={{
                    readOnly: true,
                    renderSideBySide: true,
                    automaticLayout: true,
                    wordWrap: 'on',
                    minimap: { enabled: false }
                  }}
                />
              </div>
            )}

            {/* 5. Results ready - Tab: AI Explanation Feedback */}
            {hasResult && !loading && !error && activeTab === 'explanation' && (
              <div className="flex-1 p-6 overflow-y-auto bg-white dark:bg-slate-900">
                <div className="max-w-none text-slate-800 dark:text-slate-200">
                  <div className="flex items-center space-x-2 mb-4 bg-purple-500/10 text-purple-700 dark:text-purple-300 p-3 rounded-lg border border-purple-500/20">
                    <span className="text-lg">🛡️</span>
                    <span className="text-xs font-semibold uppercase tracking-wider">AI Auditor Executive Summary</span>
                  </div>
                  
                  {/* Clean custom renderer for simple markdown explanations */}
                  <div className="space-y-4 text-sm leading-relaxed prose dark:prose-invert">
                    {explanation.split('\n\n').map((paragraph, index) => {
                      if (paragraph.trim().startsWith('###') || paragraph.trim().startsWith('##')) {
                        const title = paragraph.replace(/^[#\s]+/, '')
                        return (
                          <h4 key={index} className="text-base font-bold text-slate-950 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-1 mt-6">
                            {title}
                          </h4>
                        )
                      }
                      
                      if (paragraph.trim().startsWith('-') || paragraph.trim().startsWith('*')) {
                        return (
                          <ul key={index} className="list-disc pl-5 space-y-1.5">
                            {paragraph.split('\n').map((line, lIndex) => {
                              const cleanedLine = line.replace(/^[\s-*]+/, '')
                              return (
                                <li key={lIndex} className="text-slate-700 dark:text-slate-300">
                                  {/* Render bold text inside items */}
                                  {cleanedLine.split('**').map((part, pIdx) => 
                                    pIdx % 2 === 1 ? <strong key={pIdx} className="font-semibold text-slate-900 dark:text-white">{part}</strong> : part
                                  )}
                                </li>
                              )
                            })}
                          </ul>
                        )
                      }

                      return (
                        <p key={index} className="text-slate-600 dark:text-slate-400">
                          {paragraph.split('**').map((part, pIdx) => 
                            pIdx % 2 === 1 ? <strong key={pIdx} className="font-semibold text-slate-900 dark:text-white">{part}</strong> : part
                          )}
                        </p>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="py-4 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-900 transition-colors">
        <p>Reviewer.AI • Powered by OpenAI LLM Orchestration • Visual Monaco Diff Engine</p>
      </footer>
    </div>
  )
}
