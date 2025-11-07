import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import MicroLab1 from './pages/MicroLab1';
import MicroLab2 from './pages/MicroLab2';
import MicroLab3 from './pages/MicroLab3';
import WeatherWidget from './pages/WeatherWidget';
import SearchAsYouType from './pages/SearchAsYouType';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/micro-lab-1" element={<MicroLab1 />} />
          <Route path="/micro-lab-2" element={<MicroLab2 />} />
          <Route path="/micro-lab-3" element={<MicroLab3 />} />
          <Route path="/weather-widget" element={<WeatherWidget />} />
          <Route path="/search" element={<SearchAsYouType />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
