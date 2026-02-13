import { BrowserRouter, Routes, Route } from 'react-router-dom';
import SearchPage from './components/SearchPage';
import WeatherDetail from './components/WeatherDetail';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/details/:cityName" element={<WeatherDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;