import { useState } from 'react';
import './LabPage.css';

function MicroLab3() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPost = async (id) => {
    setLoading(true);
    setError(null);
    setPost(null);

    // Simulate delay to show spinner
    await new Promise(resolve => setTimeout(resolve, 1000));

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
        <h1>Micro-Lab 3: Loading States</h1>
        <p>Add spinner during fetch to improve UX</p>
      </div>

      <div className="lab-content">
        <div className="instructions">
          <h2>Task</h2>
          <ul>
            <li>Show spinner before data loads</li>
            <li>Hide spinner when data arrives</li>
            <li><strong>Stretch:</strong> Hide spinner on error</li>
            <li><strong>Stretch:</strong> Show skeleton UI instead</li>
          </ul>
          <div className="note">
            <strong>Note:</strong> API returns Latin text (normal for placeholder APIs). Watch the loading state!
          </div>
        </div>

        <div className="lab-demo">
          <h2>Demo</h2>
          <div className="button-group">
            <button 
              onClick={() => fetchPost(1)} 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Fetch Post #1'}
            </button>
            <button 
              onClick={() => fetchPost(999)} 
              className="btn btn-danger"
              disabled={loading}
            >
              Test Error (Post #999)
            </button>
          </div>

          {loading && (
            <div className="spinner-container">
              <div className="spinner"></div>
              <p>Fetching data...</p>
            </div>
          )}

          {error && !loading && (
            <div className="error-card">
              <h3>⚠️ Error</h3>
              <p>{error}</p>
            </div>
          )}

          {post && !loading && !error && (
            <div className="result-card success">
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </div>
          )}
        </div>

        <div className="code-section">
          <h3>Code Example</h3>
          <pre>
{`const [loading, setLoading] = useState(false);

const fetchData = async () => {
  setLoading(true);
  try {
    const response = await fetch(url);
    const data = await response.json();
    // use data
  } catch (error) {
    // handle error
  } finally {
    setLoading(false); // Always hide spinner
  }
};`}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default MicroLab3;

