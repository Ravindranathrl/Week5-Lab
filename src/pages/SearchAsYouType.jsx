import { useState, useEffect } from 'react';
import './LabPage.css';

function SearchAsYouType() {
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all users on mount
  useEffect(() => {
    fetchUsers();
  }, []);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm) {
        const filtered = users.filter(user =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredUsers(filtered);
      } else {
        setFilteredUsers(users);
      }
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [searchTerm, users]);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setUsers(data);
      setFilteredUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const highlightMatch = (text, search) => {
    if (!search) return text;
    
    const parts = text.split(new RegExp(`(${search})`, 'gi'));
    return parts.map((part, index) =>
      part.toLowerCase() === search.toLowerCase() ? (
        <mark key={index}>{part}</mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="lab-page">
      <div className="lab-header">
        <h1>Capstone Lab 2: Search-as-You-Type</h1>
        <p>Dynamic search with debouncing and real-time results</p>
      </div>

      <div className="lab-content">
        <div className="instructions">
          <h2>Requirements</h2>
          <ul>
            <li>Input field triggers search on typing</li>
            <li>Fetch users from JSONPlaceholder API</li>
            <li>Implement debounce (300ms delay)</li>
            <li>Filter results by name or email</li>
            <li><strong>Stretch:</strong> Highlight matching text, cache queries</li>
          </ul>
        </div>

        <div className="lab-demo">
          <h2>Demo</h2>
          <div className="search-box">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search users by name or email..."
              className="search-input full-width"
            />
            {loading && <span className="search-loading">🔄</span>}
          </div>

          {error && (
            <div className="error-card">
              <h3>⚠️ Error</h3>
              <p>{error}</p>
              <button onClick={fetchUsers} className="btn btn-small">
                Retry
              </button>
            </div>
          )}

          {!loading && !error && (
            <div className="search-results">
              <p className="results-count">
                {filteredUsers.length} {filteredUsers.length === 1 ? 'result' : 'results'} found
              </p>
              
              {filteredUsers.length === 0 && searchTerm && (
                <div className="no-results">
                  <p>No users found matching "{searchTerm}"</p>
                </div>
              )}

              <div className="user-list">
                {filteredUsers.map((user) => (
                  <div key={user.id} className="user-card">
                    <div className="user-avatar">
                      {user.name.charAt(0)}
                    </div>
                    <div className="user-info">
                      <h4>{highlightMatch(user.name, searchTerm)}</h4>
                      <p>{highlightMatch(user.email, searchTerm)}</p>
                      <small>{user.company.name}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="code-section">
          <h3>Debounce Example</h3>
          <pre>
{`useEffect(() => {
  const timer = setTimeout(() => {
    // Search after 300ms of no typing
    performSearch(searchTerm);
  }, 300);

  return () => clearTimeout(timer); // Cleanup
}, [searchTerm]);`}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default SearchAsYouType;

