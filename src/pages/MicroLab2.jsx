import { useState } from 'react';
import './LabPage.css';

function MicroLab2() {
  const [post, setPost] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchPost = async (id) => {
    setLoading(true);
    setError(null);
    setPost(null);

    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setPost(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lab-page">
      <div className="lab-header">
        <h1>Micro-Lab 2: Error Handling</h1>
        <p>Handle invalid IDs and show inline error messages</p>
      </div>

      <div className="lab-content">
        <div className="instructions">
          <h2>Task</h2>
          <ul>
            <li>Handle invalid post IDs gracefully</li>
            <li>Show inline error message on failure</li>
            <li>Use response.ok to check status</li>
            <li><strong>Stretch:</strong> Catch network errors</li>
          </ul>
          <div className="note">
            <strong>Note:</strong> The API returns Latin placeholder text. Focus on error handling, not the content.
          </div>
        </div>

        <div className="lab-demo">
          <h2>Demo</h2>
          <div className="button-group">
            <button onClick={() => fetchPost(1)} className="btn btn-primary">
              Valid Post #1
            </button>
            <button onClick={() => fetchPost(999)} className="btn btn-secondary">
              Invalid Post #999
            </button>
            <button onClick={() => fetchPost('abc')} className="btn btn-danger">
              Bad Request
            </button>
          </div>

          {loading && <div className="loading">Loading...</div>}

          {error && !loading && (
            <div className="error-card">
              <h3>⚠️ Error</h3>
              <p>{error}</p>
              <button onClick={() => setError(null)} className="btn btn-small">
                Dismiss
              </button>
            </div>
          )}

          {post && !loading && !error && (
            <div className="result-card success">
              <h3>✓ Success</h3>
              <h4>{post.title}</h4>
              <p>{post.body}</p>
            </div>
          )}
        </div>

        <div className="code-section">
          <h3>Code Example</h3>
          <pre>
{`try {
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(\`HTTP error! status: \${response.status}\`);
  }
  
  const data = await response.json();
  // use data
} catch (error) {
  // show error message
  console.error('Fetch error:', error);
}`}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default MicroLab2;

