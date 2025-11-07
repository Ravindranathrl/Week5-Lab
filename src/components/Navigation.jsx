import { Link } from 'react-router-dom';
import './Navigation.css';

function Navigation() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          Week 5 Labs
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/micro-lab-1" className="nav-link">
              Micro-Lab 1
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/micro-lab-2" className="nav-link">
              Micro-Lab 2
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/micro-lab-3" className="nav-link">
              Micro-Lab 3
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/weather-widget" className="nav-link">
              Weather Widget
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/search" className="nav-link">
              Search
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;

