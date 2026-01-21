import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function SearchItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('lost');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchItems();
  }, [search, category, status]);

  const fetchItems = async () => {
    setLoading(true);
    setError('');
    try {
      let url = '/api/items?status=' + status;
      if (category) url += '&category=' + category;
      if (search) url += '&search=' + search;

      const response = await axios.get(url);
      setItems(response.data);
    } catch (err) {
      setError('Failed to load items');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2 style={{ marginBottom: '30px' }}>Search Lost & Found Items</h2>

      <div style={{ background: 'white', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label>Search</label>
            <input
              type="text"
              placeholder="Search by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ margin: 0 }}>
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Accessories">Accessories</option>
              <option value="Clothing">Clothing</option>
              <option value="Bags">Bags</option>
              <option value="Documents">Documents</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group" style={{ margin: 0 }}>
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="lost">Lost Items</option>
              <option value="found">Found Items</option>
            </select>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="grid">
        {items.length > 0 ? (
          items.map(item => (
            <div key={item.id} className="card">
              {item.photo_url && (
                <img src={item.photo_url} alt={item.title} className="card-image" />
              )}
              <h3 className="card-title">{item.title}</h3>
              <p className="card-text">{item.description?.substring(0, 80)}...</p>
              <p className="card-text"><strong>Category:</strong> {item.category || '-'}</p>
              <p className="card-text"><strong>Location:</strong> {item.location || '-'}</p>
              <div className="card-meta">
                <span className={`badge badge-${item.status}`}>{item.status}</span>
                <Link to={`/item/${item.id}`} style={{ color: '#667eea', textDecoration: 'none' }}>
                  View Details →
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p style={{ gridColumn: '1 / -1', textAlign: 'center' }}>
            {loading ? 'Loading...' : 'No items found matching your search.'}
          </p>
        )}
      </div>
    </div>
  );
}

export default SearchItems;
