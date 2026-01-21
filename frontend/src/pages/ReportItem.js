import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ReportItem() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    date_lost: ''
  });
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }
    setPhoto(file);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    if (!formData.title) {
      setError('Title is required');
      setLoading(false);
      return;
    }

    const userId = localStorage.getItem('userId');
    if (!userId) {
      setError('You must be logged in to report an item');
      setLoading(false);
      return;
    }

    const data = new FormData();
    data.append('user_id', userId);
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('category', formData.category);
    data.append('location', formData.location);
    data.append('date_lost', formData.date_lost);
    if (photo) {
      data.append('photo', photo);
    }

    try {
      await axios.post('/api/items', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSuccess('Item reported successfully! Redirecting...');
      setTimeout(() => navigate('/search'), 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to report item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="form-container">
        <h2 className="form-title">Report a Lost Item</h2>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Item Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="e.g., Blue Backpack, Black Wallet"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe the item in detail..."
            ></textarea>
          </div>

          <div className="form-group">
            <label>Category</label>
            <select name="category" value={formData.category} onChange={handleInputChange}>
              <option value="">Select Category</option>
              <option value="Electronics">Electronics</option>
              <option value="Accessories">Accessories</option>
              <option value="Clothing">Clothing</option>
              <option value="Bags">Bags</option>
              <option value="Documents">Documents</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Location Lost</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              placeholder="Where was it lost?"
            />
          </div>

          <div className="form-group">
            <label>Date Lost</label>
            <input
              type="date"
              name="date_lost"
              value={formData.date_lost}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Photo</label>
            <input
              type="file"
              onChange={handlePhotoChange}
              accept="image/*"
            />
            <small style={{ color: '#999' }}>Max file size: 5MB</small>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Reporting...' : 'Report Item'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ReportItem;
