import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

function UserProfile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [userItems, setUserItems] = useState([]);
  const [userClaims, setUserClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});

  const userId = localStorage.getItem('userId');
  const isOwnProfile = userId === id;

  useEffect(() => {
    fetchUser();
    fetchUserItems();
    if (isOwnProfile) {
      fetchUserClaims();
    }
  }, [id, userId]);

  const fetchUser = async () => {
    try {
      const response = await axios.get(`/api/users/${id}`);
      setUser(response.data);
      setFormData(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load user profile');
      setLoading(false);
    }
  };

  const fetchUserItems = async () => {
    try {
      const response = await axios.get('/api/items');
      setUserItems(response.data.filter(item => item.user_id === parseInt(id)));
    } catch (err) {
      console.error('Failed to load user items');
    }
  };

  const fetchUserClaims = async () => {
    try {
      const response = await axios.get(`/api/claims/user/${id}`);
      setUserClaims(response.data);
    } catch (err) {
      console.error('Failed to load claims');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = async () => {
    try {
      await axios.put(`/api/users/${id}`, formData);
      setUser(formData);
      setEditing(false);
      alert('Profile updated successfully!');
    } catch (err) {
      alert('Failed to update profile');
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container"><div className="alert alert-error">{error}</div></div>;
  if (!user) return <div className="container"><p>User not found</p></div>;

  return (
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        {/* Profile Info */}
        <div className="card">
          <h2>{user.name}</h2>
          
          {!editing ? (
            <>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone || '-'}</p>
              <p><strong>College ID:</strong> {user.college_id || '-'}</p>
              <p><strong>Member Since:</strong> {new Date(user.created_at).toLocaleDateString()}</p>
              
              {isOwnProfile && (
                <button
                  onClick={() => setEditing(true)}
                  className="btn btn-primary"
                  style={{ marginTop: '15px', width: '100%' }}
                >
                  Edit Profile
                </button>
              )}
            </>
          ) : (
            <>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone || ''}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>College ID</label>
                <input
                  type="text"
                  name="college_id"
                  value={formData.college_id || ''}
                  onChange={handleInputChange}
                />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={handleSaveProfile} className="btn btn-success" style={{ flex: 1 }}>
                  Save
                </button>
                <button onClick={() => setEditing(false)} className="btn btn-danger" style={{ flex: 1 }}>
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>

        {/* User's Items */}
        <div>
          <h3>Items Reported ({userItems.length})</h3>
          {userItems.length > 0 ? (
            <div className="grid" style={{ gridTemplateColumns: '1fr' }}>
              {userItems.map(item => (
                <div key={item.id} className="card">
                  <h4>{item.title}</h4>
                  <p className="card-text">{item.description?.substring(0, 60)}...</p>
                  <span className={`badge badge-${item.status}`}>{item.status}</span>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: '#666' }}>No items reported yet.</p>
          )}
        </div>

        {/* User's Claims */}
        {isOwnProfile && (
          <div>
            <h3>My Claims ({userClaims.length})</h3>
            {userClaims.length > 0 ? (
              <div className="grid" style={{ gridTemplateColumns: '1fr' }}>
                {userClaims.map(claim => (
                  <div key={claim.id} className="card">
                    <h4>{claim.title}</h4>
                    <p className="card-text">{claim.description?.substring(0, 60)}...</p>
                    <span className={`badge badge-${claim.status}`}>{claim.status}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: '#666' }}>No claims made yet.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default UserProfile;
