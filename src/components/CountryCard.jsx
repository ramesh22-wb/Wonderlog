import React from 'react';
import '../styles/CountryCard.css';

export default function CountryCard({
  country,
  inBucketList,
  isVisited,
  onToggleBucketList,
  onToggleVisited,
  onClick
}) {
  const flag = country.flags?.png || '';
  const name = country.name?.common || country.name;
  const region = country.region || 'N/A';
  const population = country.population?.toLocaleString() || 'N/A';

  return (
    <div className="country-card">
      <div className="card-flag" onClick={onClick}>
        {flag && <img src={flag} alt={name} />}
      </div>

      <div className="card-content">
        <h3 onClick={onClick} className="card-title">{name}</h3>
        <p className="card-region">{region}</p>
        <p className="card-population">👥 {population}</p>

        <div className="card-actions">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleBucketList();
            }}
            className={`card-btn ${inBucketList ? 'active' : ''}`}
            title="Add to bucket list"
          >
            📌
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleVisited();
            }}
            className={`card-btn ${isVisited ? 'active' : ''}`}
            title="Mark as visited"
          >
            ✅
          </button>
        </div>
      </div>
    </div>
  );
}
