import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { countryService } from '../services/countryService';
import { useAuth } from '../hooks/useAuth';
import { useDarkMode } from '../hooks/useDarkMode';
import CountryCard from '../components/CountryCard';
import '../styles/Explore.css';

export default function Explore() {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [bucketList, setBucketList] = useState([]);
  const [visited, setVisited] = useState([]);
  const { logout } = useAuth();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const navigate = useNavigate();

  // Load bucket list and visited from localStorage
  useEffect(() => {
    const savedBucketList = JSON.parse(localStorage.getItem('bucketList') || '[]');
    const savedVisited = JSON.parse(localStorage.getItem('visited') || '[]');
    setBucketList(savedBucketList);
    setVisited(savedVisited);
  }, []);

  // Fetch countries
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        const data = await countryService.getAllCountries();
        setCountries(data);
        setFilteredCountries(data);
        setError('');
      } catch (err) {
        setError('Failed to load countries. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  // Filter and sort countries
  useEffect(() => {
    let filtered = countries;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(country =>
        country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Region filter
    if (selectedRegion !== 'all') {
      filtered = filtered.filter(country => country.region === selectedRegion);
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.common.localeCompare(b.name.common);
      } else if (sortBy === 'population') {
        return b.population - a.population;
      } else if (sortBy === 'area') {
        return b.area - a.area;
      }
      return 0;
    });

    setFilteredCountries(filtered);
  }, [countries, searchTerm, selectedRegion, sortBy]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleBucketList = (code) => {
    let updatedList = bucketList.includes(code)
      ? bucketList.filter(c => c !== code)
      : [...bucketList, code];
    setBucketList(updatedList);
    localStorage.setItem('bucketList', JSON.stringify(updatedList));
  };

  const toggleVisited = (code) => {
    let updatedList = visited.includes(code)
      ? visited.filter(c => c !== code)
      : [...visited, code];
    setVisited(updatedList);
    localStorage.setItem('visited', JSON.stringify(updatedList));
  };

  const getRegions = () => {
    const regions = new Set(countries.map(c => c.region));
    return Array.from(regions).sort();
  };

  return (
    <div className="explore-container">
      <header className="explore-header">
        <div className="header-top">
          <h1>🌍 WanderLog - Explore</h1>
          <div className="header-actions">
            <button className="dark-mode-toggle" onClick={toggleDarkMode} title="Toggle dark mode">
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </header>

      <div className="explore-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search countries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filters">
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Regions</option>
            {getRegions().map(region => (
              <option key={region} value={region}>{region}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="name">Sort by Name</option>
            <option value="population">Sort by Population</option>
            <option value="area">Sort by Area</option>
          </select>
        </div>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {loading ? (
        <div className="loading">Loading countries...</div>
      ) : (
        <>
          <div className="results-info">
            <p>Showing {filteredCountries.length} of {countries.length} countries</p>
            <p>📌 Bucket List: {bucketList.length} | ✅ Visited: {visited.length}</p>
          </div>

          <div className="countries-grid">
            {filteredCountries.map(country => (
              <CountryCard
                key={country.cca3}
                country={country}
                inBucketList={bucketList.includes(country.cca3)}
                isVisited={visited.includes(country.cca3)}
                onToggleBucketList={() => toggleBucketList(country.cca3)}
                onToggleVisited={() => toggleVisited(country.cca3)}
                onClick={() => navigate(`/country/${country.cca3}`)}
              />
            ))}
          </div>

          {filteredCountries.length === 0 && (
            <div className="no-results">
              <p>No countries found matching your search.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

  // Load bucket list and visited from localStorage
  useEffect(() => {
    const savedBucketList = JSON.parse(localStorage.getItem('bucketList') || '[]');
    const savedVisited = JSON.parse(localStorage.getItem('visited') || '[]');
    setBucketList(savedBucketList);
    setVisited(savedVisited);
  }, []);

  // Fetch countries
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        const data = await countryService.getAllCountries();
        setCountries(data);
        setFilteredCountries(data);
        setError('');
      } catch (err) {
        setError('Failed to load countries. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  // Filter and sort countries
  useEffect(() => {
    let filtered = countries;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(country =>
        country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Region filter
    if (selectedRegion !== 'all') {
      filtered = filtered.filter(country => country.region === selectedRegion);
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.common.localeCompare(b.name.common);
      } else if (sortBy === 'population') {
        return b.population - a.population;
      } else if (sortBy === 'area') {
        return b.area - a.area;
      }
      return 0;
    });

    setFilteredCountries(filtered);
  }, [countries, searchTerm, selectedRegion, sortBy]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleBucketList = (code) => {
    let updatedList = bucketList.includes(code)
      ? bucketList.filter(c => c !== code)
      : [...bucketList, code];
    setBucketList(updatedList);
    localStorage.setItem('bucketList', JSON.stringify(updatedList));
  };

  const toggleVisited = (code) => {
    let updatedList = visited.includes(code)
      ? visited.filter(c => c !== code)
      : [...visited, code];
    setVisited(updatedList);
    localStorage.setItem('visited', JSON.stringify(updatedList));
  };

  const getRegions = () => {
    const regions = new Set(countries.map(c => c.region));
    return Array.from(regions).sort();
  };

  return (
    <div className="explore-container">
      <header className="explore-header">
        <div className="header-top">
          <h1>🌍 WanderLog - Explore</h1>
          <div className="header-actions">
            <button className="dark-mode-toggle" onClick={toggleDarkMode} title="Toggle dark mode">
              {isDarkMode ? '☀️' : '🌙'}
            </button>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </header>

      <div className="explore-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search countries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filters">
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Regions</option>
            {getRegions().map(region => (
              <option key={region} value={region}>{region}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="name">Sort by Name</option>
            <option value="population">Sort by Population</option>
            <option value="area">Sort by Area</option>
          </select>
        </div>
      </div>

      {error && <div className="error-banner">{error}</div>}

      {loading ? (
        <div className="loading">Loading countries...</div>
      ) : (
        <>
          <div className="results-info">
            <p>Showing {filteredCountries.length} of {countries.length} countries</p>
            <p>📌 Bucket List: {bucketList.length} | ✅ Visited: {visited.length}</p>
          </div>

          <div className="countries-grid">
            {filteredCountries.map(country => (
              <CountryCard
                key={country.cca3}
                country={country}
                inBucketList={bucketList.includes(country.cca3)}
                isVisited={visited.includes(country.cca3)}
                onToggleBucketList={() => toggleBucketList(country.cca3)}
                onToggleVisited={() => toggleVisited(country.cca3)}
                onClick={() => navigate(`/country/${country.cca3}`)}
              />
            ))}
          </div>

          {filteredCountries.length === 0 && (
            <div className="no-results">
              <p>No countries found matching your search.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
