import { useState } from 'react';
import './LabPage.css';

function MicroLab1() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchPost = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
      const data = await response.json();
      setPost(data);
    } catch (error) {
      console.error('Error fetching post:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lab-page">
      <div className="lab-header">
        <h1>Micro-Lab 1: Basic Fetch</h1>
        <p>Fetch a post and display its title and body</p>
      </div>

      <div className="lab-content">
        <div className="instructions">
          <h2>Task</h2>
          <ul>
            <li>Fetch post with ID=2 from JSONPlaceholder</li>
            <li>Display both title and body</li>
            <li><strong>Stretch:</strong> Try ID=150</li>
          </ul>
          <div className="note">
            <strong>Note:</strong> JSONPlaceholder returns Latin placeholder text (Lorem Ipsum style). This is normal for test APIs.
          </div>
        </div>

        <div className="lab-demo">
          <h2>Demo</h2>
          <div className="button-group">
            <button onClick={() => fetchPost(2)} className="btn btn-primary">
              Fetch Post #2
            </button>
            <button onClick={() => fetchPost(150)} className="btn btn-secondary">
              Fetch Post #150 (Stretch)
            </button>
          </div>

          {loading && <div className="loading">Loading...</div>}

          {post && !loading && (
            <div className="result-card">
              <h3>{post.title}</h3>
              <p>{post.body}</p>
              <small>Post ID: {post.id}</small>
            </div>
          )}
        </div>

        <div className="code-section">
          <h3>Code Example</h3>
          <pre>
{`const response = await fetch(
  'https://jsonplaceholder.typicode.com/posts/2'
);
const data = await response.json();
console.log(data.title, data.body);`}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default MicroLab1;

