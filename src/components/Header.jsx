import { Link, NavLink } from 'react-router'
import { useState } from 'react'

// SearchBar component for navigating to search results
// Only searches when user submits the form (not on every keystroke)
function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')

  // Handle form submission (Enter key or button click)
  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <input
        type="search"
        placeholder="Search…"
        aria-label="Search all pages"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />
      <button type="submit" aria-label="Search">🔍</button>
    </form>
  )
}

export default function Header({ onSearch }) {
  return (
    <header>
      <nav aria-label="Main navigation">
        <ul className="nav-left">
          <li>
            <Link to="/" className="title" aria-label="CJD Guide home">
              <img src="/icons/android-chrome-192x192.png" alt="CJD Guide" width="50" height="50" />
            </Link>
          </li>
          <li><NavLink to="/" end>Overview</NavLink></li>
          <li><NavLink to="/symptoms">Symptoms</NavLink></li>
          <li><NavLink to="/risk-factors">Risk Factors</NavLink></li>
          <li><NavLink to="/diagnosis">Diagnosis</NavLink></li>
          <li><NavLink to="/treatments">Treatments</NavLink></li>
          <li><NavLink to="/cause-and-effect">Cause & Effect</NavLink></li>
          <li><NavLink to="/sources">Sources</NavLink></li>
        </ul>
        <div className="nav-right">
          <li className="quizTab"><NavLink to="/quiz">Quiz</NavLink></li>
          <SearchBar onSearch={onSearch} />
        </div>
      </nav>
    </header>
  )
}
