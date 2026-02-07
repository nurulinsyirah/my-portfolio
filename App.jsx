import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Setup axios
axios.defaults.baseURL = '';

// Navbar Component
const Navbar = ({ isAuthenticated, onLogout }) => (
  <nav style={{
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }}>
    <h1 style={{ fontSize: '1.5rem' }}>My E-Portfolio</h1>
    <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
      {isAuthenticated ? (
        <>
          <Link to="/admin" style={{ color: 'white', textDecoration: 'none' }}>Admin</Link>
          <button onClick={onLogout} style={{
            background: '#e53e3e',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '4px',
            cursor: 'pointer'
          }}>
            Logout
          </button>
        </>
      ) : (
        <Link to="/login" style={{
          background: '#4299e1',
          color: 'white',
          textDecoration: 'none',
          padding: '8px 16px',
          borderRadius: '4px'
        }}>
          Admin Login
        </Link>
      )}
    </div>
  </nav>
);

// Login Component
const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('12345');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await axios.post('/api/login', {
        username,
        password
      });
      
      if (response.data.success) {
        onLogin(response.data.token);
        toast.success('Login successful!');
      } else {
        toast.error('Login failed: ' + response.data.message);
      }
    } catch (error) {
      toast.error('Login error: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '100px auto',
      padding: '30px',
      background: 'white',
      borderRadius: '10px',
      boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '25px' }}>Admin Login</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px' }}>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '5px'
            }}
            required
          />
        </div>
        
        <div style={{ marginBottom: '25px' }}>
          <label style={{ display: 'block', marginBottom: '8px' }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              border: '1px solid #ddd',
              borderRadius: '5px'
            }}
            required
          />
        </div>
        
        <button 
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            background: loading ? '#ccc' : '#48bb78',
            color: 'white',
            border: 'none',
            padding: '12px',
            borderRadius: '5px',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      
      <div style={{ 
        marginTop: '20px', 
        padding: '15px', 
        background: '#f7fafc', 
        borderRadius: '5px',
        fontSize: '14px'
      }}>
        <p><strong>Default Credentials:</strong></p>
        <p>Username: <code>admin</code></p>
        <p>Password: <code>12345</code></p>
      </div>
    </div>
  );
};

// Public View Component
const PublicView = () => {
  const [cvData, setCvData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCVData();
  }, []);

  const fetchCVData = async () => {
    try {
      const response = await axios.get('/api/cv');
      console.log('CV Data:', response.data);
      setCvData(response.data);
    } catch (error) {
      console.error('Error loading CV:', error);
      toast.error('Failed to load CV data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading CV data...</div>;
  }

  if (!cvData) {
    return (
      <div style={{ padding: '30px', textAlign: 'center' }}>
        <h2>Welcome to E-Portfolio</h2>
        <p>No CV data available yet.</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '40px',
        borderRadius: '10px',
        marginBottom: '30px'
      }}>
        <h1 style={{ fontSize: '2.5rem' }}>{cvData.personalInfo?.name || 'Your Name'}</h1>
        <p style={{ fontSize: '1.2rem', marginTop: '10px' }}>
          {cvData.professionalObjective || 'Professional objective'}
        </p>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '25px' }}>
          {cvData.personalInfo?.email && (
            <div>📧 {cvData.personalInfo.email}</div>
          )}
          {cvData.personalInfo?.phone && (
            <div>📞 {cvData.personalInfo.phone}</div>
          )}
          {cvData.personalInfo?.address && (
            <div>📍 {cvData.personalInfo.address}</div>
          )}
        </div>
      </div>

      {/* Education */}
      <div style={{
        background: 'white',
        padding: '30px',
        borderRadius: '10px',
        marginBottom: '20px',
        boxShadow: '0 3px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ borderBottom: '3px solid #667eea', paddingBottom: '10px' }}>Education</h2>
        {cvData.education && cvData.education.length > 0 ? (
          cvData.education.map((edu, index) => (
            <div key={index} style={{ marginTop: '20px' }}>
              <h3>{edu.institution}</h3>
              <p><strong>{edu.degree}</strong> ({edu.year})</p>
              {edu.gpa && <p>GPA: {edu.gpa}</p>}
            </div>
          ))
        ) : (
          <p style={{ color: '#666', marginTop: '15px' }}>No education information</p>
        )}
      </div>

      {/* Footer */}
      <div style={{ textAlign: 'center', marginTop: '40px', color: '#888' }}>
        <p>© {new Date().getFullYear()} My E-Portfolio</p>
      </div>
    </div>
  );
};

// Admin View Component
const AdminView = () => {
  const [cvData, setCvData] = useState({
    personalInfo: { name: '', email: '', phone: '', address: '' },
    professionalObjective: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCVData();
  }, []);

  const fetchCVData = async () => {
    try {
      const response = await axios.get('/api/cv');
      if (response.data) {
        setCvData({
          personalInfo: response.data.personalInfo || { name: '', email: '', phone: '', address: '' },
          professionalObjective: response.data.professionalObjective || ''
        });
      }
    } catch (error) {
      console.error('Error fetching CV:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    if (field.startsWith('personalInfo.')) {
      const subField = field.split('.')[1];
      setCvData(prev => ({
        ...prev,
        personalInfo: { ...prev.personalInfo, [subField]: value }
      }));
    } else {
      setCvData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.put('/api/cv', cvData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('CV updated successfully!');
      fetchCVData(); // Refresh
    } catch (error) {
      toast.error('Failed to update: ' + (error.response?.data?.error || error.message));
    }
  };

  if (loading) return <div style={{ padding: '30px', textAlign: 'center' }}>Loading...</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '30px' }}>
      <h1>Admin Panel</h1>
      <p>Edit your CV information:</p>
      
      <div style={{ marginTop: '30px' }}>
        <h2>Personal Information</h2>
        
        <div style={{ marginBottom: '20px' }}>
          <label>Full Name</label>
          <input
            type="text"
            value={cvData.personalInfo.name}
            onChange={(e) => handleInputChange('personalInfo.name', e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              marginTop: '5px',
              border: '1px solid #ddd',
              borderRadius: '5px'
            }}
          />
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <label>Professional Objective</label>
          <textarea
            value={cvData.professionalObjective}
            onChange={(e) => handleInputChange('professionalObjective', e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              marginTop: '5px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              minHeight: '100px'
            }}
          />
        </div>
        
        <div style={{ display: 'flex', gap: '15px', marginTop: '30px' }}>
          <button
            onClick={() => window.location.href = '/'}
            style={{
              padding: '12px 25px',
              background: '#a0aec0',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            View Site
          </button>
          
          <button
            onClick={handleSave}
            style={{
              padding: '12px 25px',
              background: '#48bb78',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (token) => {
    localStorage.setItem('token', token);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    toast.info('Logged out');
  };

  return (
    <Router>
      <div className="App">
        <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />
        <ToastContainer position="top-right" autoClose={3000} />
        
        <Routes>
          <Route path="/" element={<PublicView />} />
          <Route path="/login" element={
            isAuthenticated ? <Navigate to="/admin" /> : <Login onLogin={handleLogin} />
          } />
          <Route path="/admin" element={
            isAuthenticated ? <AdminView /> : <Navigate to="/login" />
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;