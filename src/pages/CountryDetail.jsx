import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { countryService } from '../services/countryService';
import '../styles/CountryDetail.css';

export default function CountryDetail() {
  const { code } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [inBucketList, setInBucketList] = useState(false);
  const [isVisited, setIsVisited] = useState(false);

  useEffect(() => {
    // Load bucket list and visited status
    const bucketList = JSON.parse(localStorage.getItem('bucketList') || '[]');
    const visited = JSON.parse(localStorage.getItem('visited') || '[]');
    setInBucketList(bucketList.includes(code));
    setIsVisited(visited.includes(code));

    // Fetch country details
    const fetchCountry = async () => {
      try {
        setLoading(true);
        const data = await countryService.getCountryByCode(code);
        setCountry(data);
        setError('');
      } catch (err) {
        setError('Failed to load country details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCountry();
  }, [code]);

  const toggleBucketList = () => {
    const bucketList = JSON.parse(localStorage.getItem('bucketList') || '[]');
    const updated = inBucketList
      ? bucketList.filter(c => c !== code)
      : [...bucketList, code];
    localStorage.setItem('bucketList', JSON.stringify(updated));
    setInBucketList(!inBucketList);
  };

  const toggleVisited = () => {
    const visited = JSON.parse(localStorage.getItem('visited') || '[]');
    const updated = isVisited
      ? visited.filter(c => c !== code)
      : [...visited, code];
    localStorage.setItem('visited', JSON.stringify(updated));
    setIsVisited(!isVisited);
  };

  if (loading) {
    return <div className="detail-loading">Loading country details...</div>;
  }

  if (error || !country) {
    return (
      <div className="detail-error">
        <p>{error || 'Country not found'}</p>
        <button onClick={() => navigate('/explore')} className="back-btn">Back to Explore</button>
      </div>
    );
  }

  const name = country.name?.common || country.name;
  const official = country.name?.official || '';
  const flag = country.flags?.png || '';
  const region = country.region || 'N/A';
  const capital = country.capital?.[0] || 'N/A';
  const population = country.population?.toLocaleString() || 'N/A';
  const area = country.area?.toLocaleString() || 'N/A';
  const languages = country.languages ? Object.values(country.languages).join(', ') : 'N/A';
  const currencies = country.currencies ? Object.values(country.currencies).map(c => c.name).join(', ') : 'N/A';

  return (
    <div className="detail-container">
      <button onClick={() => navigate('/explore')} className="back-btn">← Back to Explore</button>

      <div className="detail-card">
        <div className="detail-flag">
          {flag && <img src={flag} alt={name} className="flag-image" />}
        </div>

        <div className="detail-content">
          <h1>{name}</h1>
          {official && <p className="official-name">{official}</p>}

          <div className="detail-actions">
            <button
              onClick={toggleBucketList}
              className={`action-btn ${inBucketList ? 'active' : ''}`}
            >
              {inBucketList ? '📌 Remove from Bucket List' : '📌 Add to Bucket List'}
            </button>
            <button
              onClick={toggleVisited}
              className={`action-btn ${isVisited ? 'active' : ''}`}
            >
              {isVisited ? '✅ Mark as Unvisited' : '✅ Mark as Visited'}
            </button>
          </div>

          <div className="detail-info">
            <div className="info-section">
              <h3>General Information</h3>
              <p><strong>Region:</strong> {region}</p>
              <p><strong>Capital:</strong> {capital}</p>
            </div>

            <div className="info-section">
              <h3>Statistics</h3>
              <p><strong>Population:</strong> {population}</p>
              <p><strong>Area:</strong> {area} km²</p>
            </div>

            <div className="info-section">
              <h3>Details</h3>
              <p><strong>Languages:</strong> {languages}</p>
              <p><strong>Currencies:</strong> {currencies}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
