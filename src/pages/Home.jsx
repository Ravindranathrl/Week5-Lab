import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Week 5: AJAX & JSON APIs</h1>
        <p className="subtitle">Learn fetch API, error handling, and async data loading</p>
      </div>

      <div className="labs-grid">
        <div className="lab-card micro">
          <h2>Micro-Labs</h2>
          <p>Quick exercises to learn fundamentals</p>
          <div className="lab-links">
            <Link to="/micro-lab-1" className="lab-link">
              <h3>Lab 1: Basic Fetch</h3>
              <p>Fetch and display post data</p>
            </Link>
            <Link to="/micro-lab-2" className="lab-link">
              <h3>Lab 2: Error Handling</h3>
              <p>Handle errors gracefully</p>
            </Link>
            <Link to="/micro-lab-3" className="lab-link">
              <h3>Lab 3: Loading States</h3>
              <p>Add spinner during fetch</p>
            </Link>
          </div>
        </div>

        <div className="lab-card capstone">
          <h2>Capstone Labs</h2>
          <p>Real-world projects</p>
          <div className="lab-links">
            <Link to="/weather-widget" className="lab-link">
              <h3>Weather Widget</h3>
              <p>Fetch and display weather data</p>
            </Link>
            <Link to="/search" className="lab-link">
              <h3>Search-as-You-Type</h3>
              <p>Dynamic search with debouncing</p>
            </Link>
          </div>
        </div>
      </div>

      <div className="info-section">
        <h2>What You'll Learn</h2>
        <ul>
          <li>Fetch API and async/await</li>
          <li>Error handling with try/catch</li>
          <li>Loading states and UX patterns</li>
          <li>Working with REST APIs</li>
          <li>Debouncing for search</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;

