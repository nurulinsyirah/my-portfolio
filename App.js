import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

// ========== NAVBAR ==========
const Navbar = ({ isAuthenticated, onLogout }) => (
  <nav style={{
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
  }}>
    <h1 style={{ fontSize: '1.5rem', fontWeight: '600' }}>My E-Portfolio</h1>
    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none', padding: '8px 16px', borderRadius: '4px' }}>
        Home
      </Link>
      {isAuthenticated ? (
        <>
          <Link to="/admin" style={{ color: 'white', textDecoration: 'none', padding: '8px 16px', borderRadius: '4px' }}>
            Admin Panel
          </Link>
          <button 
            onClick={onLogout}
            style={{
              background: '#e53e3e',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            Logout
          </button>
        </>
      ) : (
        <Link to="/login" style={{
          background: '#4299e1',
          color: 'white',
          textDecoration: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          fontWeight: '600'
        }}>
          Admin Login
        </Link>
      )}
    </div>
  </nav>
);

// ========== LOGIN (STRICT ADMIN/12345) ==========
const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // STRICT: Only admin/12345
    const correctUsername = 'admin';
    const correctPassword = '12345';
    
    setTimeout(() => {
      if (username === correctUsername && password === correctPassword) {
        onLogin('admin-token');
        toast.success('✅ Login successful! Welcome Admin!');
      } else {
        toast.error('❌ Login failed! Username: admin, Password: 12345');
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '80px auto',
      padding: '40px',
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#4a5568' }}>Admin Login</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568' }}>
            Username
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              fontSize: '16px'
            }}
            placeholder="Enter username"
            required
          />
        </div>
        
        <div style={{ marginBottom: '25px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568' }}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              fontSize: '16px'
            }}
            placeholder="Enter password"
            required
          />
        </div>
        
        <button 
          type="submit" 
          disabled={loading}
          style={{
            width: '100%',
            background: loading ? '#ccc' : '#667eea',
            color: 'white',
            border: 'none',
            padding: '12px',
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1
          }}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      
      <div style={{ 
        marginTop: '30px', 
        padding: '15px', 
        background: '#f7fafc', 
        borderRadius: '6px',
        fontSize: '14px',
        color: '#718096',
        textAlign: 'center'
      }}>
        <p><strong>Login Credentials:</strong></p>
        <p>Username: <code>admin</code></p>
        <p>Password: <code>12345</code></p>
      </div>
    </div>
  );
};

// ========== PUBLIC VIEW ==========
const PublicView = () => {
  // Load data dari localStorage untuk Public View
  const [cvData, setCvData] = useState({
    personalInfo: JSON.parse(localStorage.getItem('personalInfo')) || {
      name: 'NURUL INSYIRAH BINTI IZWAN ARAFFAD',
      email: 'nurulinsyirahuniversiti@gmail.com',
      phone: '017-2442436',
      address: 'No 12 Jalan Ecohill 3/3D, Setia Ecohill, 43500 Semenyih, Selangor',
      linkedin: 'linkedin.com/in/nurulinsyirah',
      github: 'github.com/insyirah',
      portfolio: 'https://nurulinsyirah.github.io/portfolio/'
    },
    professionalObjective: (JSON.parse(localStorage.getItem('personalInfo')) || {}).objective || 'Motivated Diploma in Computer Science student seeking an internship to gain hands-on experience in a real-world work environment. Eager to learn new skills, enhance communication abilities, and contribute positively to an organization.',
    education: JSON.parse(localStorage.getItem('education')) || [
      {
        id: 1,
        institution: 'SULTAN IDRIS EDUCATION UNIVERSITY (UPSI)',
        degree: 'Diploma in Computer Science',
        year: '2024 – Present',
        courses: 'Web Development, Database Design, Data Structures & Algorithms, Computer Networks, Operating Systems, Object-Oriented Programming'
      },
      {
        id: 2,
        institution: 'SMK ENGKU HUSAIN, SEMENYIH',
        degree: 'Sijil Pelajaran Malaysia (SPM) – Excellent Results',
        year: '2021',
        courses: ''
      }
    ],
    experience: JSON.parse(localStorage.getItem('experiences')) || [
      {
        id: 1,
        title: 'Head of Alumni, Academic & Public Relations',
        organization: 'Computer Science Society, UPSI',
        period: '2025/2026',
        description: 'Leading committee for alumni relations, academic programs, and public relations activities.'
      },
      {
        id: 2,
        title: 'Executive Committee Member',
        organization: 'Computer Science Society, UPSI',
        period: '2024/2025',
        description: 'Active member in organizing society events and activities.'
      },
      {
        id: 3,
        title: 'International Representative',
        organization: 'GLOSA: Global Storytelling Arena',
        period: '2024',
        description: 'Represented university at international storytelling competition.'
      }
    ],
    skills: JSON.parse(localStorage.getItem('skills')) || [
      {
        category: 'Programming Languages',
        items: ['Python', 'PHP', 'HTML', 'CSS']
      },
      {
        category: 'Databases',
        items: ['MySQL']
      },
      {
        category: 'Tools & Software',
        items: ['Visual Studio Code', 'Microsoft Word (Advanced)', 'Canva (Advanced)']
      },
      {
        category: 'Languages',
        items: ['Malay (Fluent)', 'English (Intermediate)']
      }
    ],
    awards: JSON.parse(localStorage.getItem('awards')) || [
      {
        id: 1,
        title: 'Dean\'s List',
        year: '2024',
        description: 'Academic excellence award'
      },
      {
        id: 2,
        title: 'AI Bootcamp: Building Smarter Solutions',
        year: '2024',
        description: 'Completed intensive AI training program'
      },
      {
        id: 3,
        title: 'Excellent SPM Results',
        year: '2021',
        description: 'Outstanding performance in national examination'
      }
    ],
    references: JSON.parse(localStorage.getItem('references')) || [
      {
        id: 1,
        name: 'Dr. Nor Masharah Binti Husain',
        position: 'Lecturer',
        organization: 'Universiti Pendidikan Sultan Idris (UPSI)',
        email: 'masharah@meta.upsi.edu.my',
        phone: '+60 5-450 6000'
      },
      {
        id: 2,
        name: 'Available upon request',
        position: '-',
        organization: '-',
        email: '-',
        phone: '-'
      }
    ]
  });

  useEffect(() => {
    // Update cvData apabila localStorage berubah
    const updateData = () => {
      setCvData({
        personalInfo: JSON.parse(localStorage.getItem('personalInfo')) || cvData.personalInfo,
        professionalObjective: (JSON.parse(localStorage.getItem('personalInfo')) || {}).objective || cvData.professionalObjective,
        education: JSON.parse(localStorage.getItem('education')) || cvData.education,
        experience: JSON.parse(localStorage.getItem('experiences')) || cvData.experience,
        skills: JSON.parse(localStorage.getItem('skills')) || cvData.skills,
        awards: JSON.parse(localStorage.getItem('awards')) || cvData.awards,
        references: JSON.parse(localStorage.getItem('references')) || cvData.references
      });
    };

    // Listen for storage changes
    window.addEventListener('storage', updateData);
    
    // Check every second for changes
    const interval = setInterval(updateData, 1000);
    
    return () => {
      window.removeEventListener('storage', updateData);
      clearInterval(interval);
    };
  }, []);

  const generatePDF = () => {
    const input = document.getElementById('cv-content');
    
    toast.info('📄 Generating PDF... Please wait');
    
    html2canvas(input, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff'
    }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 190;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
      pdf.save('Nurul_Insyirah_CV.pdf');
      toast.success('✅ PDF downloaded successfully!');
    }).catch((error) => {
      console.error('PDF error:', error);
      toast.error('Failed to generate PDF. Try printing (Ctrl+P) instead.');
    });
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      {/* Action Buttons */}
      <div style={{ textAlign: 'right', marginBottom: '30px', display: 'flex', justifyContent: 'flex-end', gap: '15px' }}>
        <button
          onClick={generatePDF}
          style={{
            background: 'linear-gradient(135deg, #e53e3e 0%, #c53030 100%)',
            color: 'white',
            border: 'none',
            padding: '14px 28px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          📄 Download as PDF
        </button>
        
        <button
          onClick={() => window.print()}
          style={{
            background: '#4a5568',
            color: 'white',
            border: 'none',
            padding: '14px 28px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          🖨️ Print CV
        </button>
      </div>
      
      {/* CV Content */}
      <div id="cv-content" style={{ fontFamily: "'Segoe UI', Tahoma, sans-serif" }}>
        
        {/* Header Section */}
        <div style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
          color: 'white',
          padding: '50px',
          borderRadius: '15px',
          marginBottom: '35px',
          textAlign: 'center'
        }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '15px', fontWeight: '700' }}>
            {cvData.personalInfo.name}
          </h1>
          <p style={{ fontSize: '1.3rem', opacity: 0.95, marginBottom: '25px', maxWidth: '800px', margin: '0 auto' }}>
            {cvData.professionalObjective}
          </p>
          
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '30px', 
            marginTop: '30px',
            justifyContent: 'center',
            background: 'rgba(255,255,255,0.1)',
            padding: '25px',
            borderRadius: '10px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.1rem' }}>
              <span style={{ background: 'rgba(255,255,255,0.2)', padding: '10px', borderRadius: '50%' }}>📧</span>
              <a href={`mailto:${cvData.personalInfo.email}`} style={{ color: 'white', textDecoration: 'none' }}>
                {cvData.personalInfo.email}
              </a>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.1rem' }}>
              <span style={{ background: 'rgba(255,255,255,0.2)', padding: '10px', borderRadius: '50%' }}>📞</span>
              <span>{cvData.personalInfo.phone}</span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.1rem' }}>
              <span style={{ background: 'rgba(255,255,255,0.2)', padding: '10px', borderRadius: '50%' }}>📍</span>
              <span>{cvData.personalInfo.address}</span>
            </div>
            
            {cvData.personalInfo.portfolio && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.1rem' }}>
                <span style={{ background: 'rgba(255,255,255,0.2)', padding: '10px', borderRadius: '50%' }}>🔗</span>
                <a href={cvData.personalInfo.portfolio} target="_blank" rel="noopener noreferrer" style={{ color: 'white', textDecoration: 'none' }}>
                  Portfolio
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Education Section */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '35px', 
          marginBottom: '30px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
        }}>
          <h2 style={{ 
            color: '#4a5568', 
            borderBottom: '3px solid #667eea', 
            paddingBottom: '15px', 
            marginBottom: '25px',
            fontSize: '1.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <span style={{ background: '#667eea', color: 'white', padding: '10px', borderRadius: '50%' }}>🎓</span>
            Education
          </h2>
          
          {cvData.education.map((edu, index) => (
            <div key={index} style={{ 
              marginBottom: '30px', 
              paddingBottom: '30px', 
              borderBottom: index < cvData.education.length - 1 ? '2px dashed #e2e8f0' : 'none' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: '15px' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ color: '#2d3748', marginBottom: '8px', fontSize: '1.4rem' }}>{edu.institution}</h3>
                  <p style={{ fontSize: '1.1rem', color: '#4a5568', marginBottom: '10px' }}>
                    <strong>{edu.degree}</strong>
                  </p>
                  {edu.courses && (
                    <p style={{ fontSize: '1rem', color: '#718096', lineHeight: '1.5', marginTop: '10px' }}>
                      <strong>Relevant coursework:</strong> {edu.courses}
                    </p>
                  )}
                </div>
                <div style={{ 
                  background: '#c6f6d5', 
                  color: '#22543d', 
                  padding: '10px 20px', 
                  borderRadius: '25px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: '600',
                  fontSize: '1rem'
                }}>
                  📅 {edu.year}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Experience Section */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '35px', 
          marginBottom: '30px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
        }}>
          <h2 style={{ 
            color: '#4a5568', 
            borderBottom: '3px solid #ed8936', 
            paddingBottom: '15px', 
            marginBottom: '25px',
            fontSize: '1.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <span style={{ background: '#ed8936', color: 'white', padding: '10px', borderRadius: '50%' }}>💼</span>
            Leadership & Involvement
          </h2>
          
          {cvData.experience.map((exp, index) => (
            <div key={index} style={{ 
              marginBottom: '35px', 
              paddingBottom: '35px', 
              borderBottom: index < cvData.experience.length - 1 ? '2px dashed #e2e8f0' : 'none' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: '15px' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ color: '#2d3748', marginBottom: '8px', fontSize: '1.4rem' }}>{exp.title}</h3>
                  <p style={{ fontSize: '1.1rem', color: '#4a5568', marginBottom: '10px', fontWeight: '600' }}>
                    {exp.organization}
                  </p>
                </div>
                <div style={{ 
                  background: '#fed7d7', 
                  color: '#9b2c2c', 
                  padding: '10px 20px', 
                  borderRadius: '25px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: '600',
                  fontSize: '1rem'
                }}>
                  ⏱️ {exp.period}
                </div>
              </div>
              <p style={{ 
                color: '#4a5568', 
                lineHeight: '1.7', 
                marginTop: '15px', 
                fontSize: '1.1rem',
                paddingLeft: '20px',
                borderLeft: '3px solid #fed7d7'
              }}>
                {exp.description}
              </p>
            </div>
          ))}
        </div>

        {/* Skills Section */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '35px', 
          marginBottom: '30px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
        }}>
          <h2 style={{ 
            color: '#4a5568', 
            borderBottom: '3px solid #38b2ac', 
            paddingBottom: '15px', 
            marginBottom: '25px',
            fontSize: '1.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <span style={{ background: '#38b2ac', color: 'white', padding: '10px', borderRadius: '50%' }}>🔧</span>
            Skills
          </h2>
          
          {cvData.skills.map((skillGroup, index) => (
            <div key={index} style={{ marginBottom: '35px' }}>
              <h3 style={{ color: '#4a5568', marginBottom: '20px', fontSize: '1.4rem', paddingLeft: '10px' }}>
                {skillGroup.category}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                {skillGroup.items.map((skill, idx) => (
                  <span key={idx} style={{
                    background: '#bee3f8',
                    color: '#2c5282',
                    padding: '12px 22px',
                    borderRadius: '30px',
                    fontSize: '16px',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    ✓ {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Awards Section */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '35px', 
          marginBottom: '30px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
        }}>
          <h2 style={{ 
            color: '#4a5568', 
            borderBottom: '3px solid #d69e2e', 
            paddingBottom: '15px', 
            marginBottom: '25px',
            fontSize: '1.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <span style={{ background: '#d69e2e', color: 'white', padding: '10px', borderRadius: '50%' }}>🏆</span>
            Awards & Achievements
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '25px' 
          }}>
            {cvData.awards.map((award, index) => (
              <div key={index} style={{ 
                background: '#f7fafc', 
                padding: '25px', 
                borderRadius: '8px',
                border: '1px solid #e2e8f0'
              }}>
                <h3 style={{ color: '#2d3748', marginBottom: '10px', fontSize: '1.2rem' }}>
                  {award.title}
                </h3>
                <p style={{ color: '#4a5568', marginBottom: '8px' }}>
                  <strong>Year:</strong> {award.year}
                </p>
                <p style={{ color: '#4a5568' }}>
                  {award.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* References Section */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '35px', 
          marginBottom: '30px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
        }}>
          <h2 style={{ 
            color: '#4a5568', 
            borderBottom: '3px solid #805ad5', 
            paddingBottom: '15px', 
            marginBottom: '25px',
            fontSize: '1.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <span style={{ background: '#805ad5', color: 'white', padding: '10px', borderRadius: '50%' }}>📝</span>
            References
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '25px' 
          }}>
            {cvData.references.map((ref, index) => (
              <div key={index} style={{ 
                background: '#f7fafc', 
                padding: '25px', 
                borderRadius: '8px',
                border: '1px solid #e2e8f0'
              }}>
                <h3 style={{ color: '#2d3748', marginBottom: '10px', fontSize: '1.2rem' }}>
                  {ref.name}
                </h3>
                <p style={{ color: '#4a5568', marginBottom: '8px' }}>
                  <strong>Position:</strong> {ref.position}
                </p>
                <p style={{ color: '#4a5568', marginBottom: '8px' }}>
                  <strong>Organization:</strong> {ref.organization}
                </p>
                <p style={{ color: '#4a5568', marginBottom: '8px' }}>
                  <strong>Email:</strong> 
                  {ref.email && ref.email !== '-' ? (
                    <a href={`mailto:${ref.email}`} style={{ color: '#4299e1', textDecoration: 'none' }}>
                      {ref.email}
                    </a>
                  ) : (
                    ` ${ref.email}`
                  )}
                </p>
                <p style={{ color: '#4a5568' }}>
                  <strong>Phone:</strong> {ref.phone}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Portfolio QR Code Section */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '35px', 
          marginBottom: '30px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
          textAlign: 'center'
        }}>
          <h2 style={{ 
            color: '#4a5568', 
            borderBottom: '3px solid #48bb78', 
            paddingBottom: '15px', 
            marginBottom: '25px',
            fontSize: '1.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            justifyContent: 'center'
          }}>
            <span style={{ background: '#48bb78', color: 'white', padding: '10px', borderRadius: '50%' }}>📁</span>
            My Portfolio
          </h2>
          
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            gap: '20px',
            maxWidth: '400px',
            margin: '0 auto'
          }}>
            <div style={{ 
              background: '#f7fafc', 
              padding: '20px', 
              borderRadius: '12px',
              border: '2px solid #e2e8f0'
            }}>
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(cvData.personalInfo.portfolio)}`}
                alt="Portfolio QR Code"
                style={{ width: '150px', height: '150px' }}
              />
              <p style={{ marginTop: '10px', color: '#4a5568', fontSize: '14px' }}>
                Scan to view my portfolio
              </p>
            </div>
            
            <a 
              href={cvData.personalInfo.portfolio} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{
                background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
                color: 'white',
                padding: '15px 30px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              🔗 Visit My Portfolio Website
            </a>
            
            <p style={{ color: '#718096', fontSize: '14px' }}>
              Contains projects, code samples, and live demos of my work.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div style={{ 
          textAlign: 'center', 
          marginTop: '50px', 
          color: '#a0aec0',
          padding: '25px',
          borderTop: '2px solid #e2e8f0',
          fontSize: '14px'
        }}>
          <p>© {new Date().getFullYear()} My E-Portfolio • All rights reserved</p>
          <p style={{ marginTop: '15px', fontSize: '12px', opacity: 0.7 }}>
            This CV was generated from my E-Portfolio system • Created with React
          </p>
        </div>
      </div>
    </div>
  );
};

// ========== ADMIN VIEW (DENGAN LOCALSTORAGE - TANPA API) ==========
const AdminView = () => {
  const [activeTab, setActiveTab] = useState('personal');
  
  // Load data dari localStorage
  const [personalInfo, setPersonalInfo] = useState(() => {
    const saved = localStorage.getItem('personalInfo');
    return saved ? JSON.parse(saved) : {
      name: 'NURUL INSYIRAH BINTI IZWAN ARAFFAD',
      email: 'nurulinsyirahuniversiti@gmail.com',
      phone: '017-2442436',
      address: 'No 12 Jalan Ecohill 3/3D, Setia Ecohill, 43500 Semenyih, Selangor',
      portfolio: 'https://nurulinsyirah.github.io/portfolio/',
      objective: 'Motivated Diploma in Computer Science student seeking an internship to gain hands-on experience in a real-world work environment. Eager to learn new skills, enhance communication abilities, and contribute positively to an organization.'
    };
  });

  const [education, setEducation] = useState(() => {
    const saved = localStorage.getItem('education');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        institution: 'SULTAN IDRIS EDUCATION UNIVERSITY (UPSI)',
        degree: 'Diploma in Computer Science',
        year: '2024 – Present',
        courses: 'Web Development, Database Design, Data Structures & Algorithms, Computer Networks, Operating Systems, Object-Oriented Programming'
      },
      {
        id: 2,
        institution: 'SMK ENGKU HUSAIN, SEMENYIH',
        degree: 'Sijil Pelajaran Malaysia (SPM) – Excellent Results',
        year: '2021',
        courses: ''
      }
    ];
  });

  const [experiences, setExperiences] = useState(() => {
    const saved = localStorage.getItem('experiences');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        title: 'Head of Alumni, Academic & Public Relations',
        organization: 'Computer Science Society, UPSI',
        period: '2025/2026',
        description: 'Leading committee for alumni relations, academic programs, and public relations activities.'
      },
      {
        id: 2,
        title: 'Executive Committee Member',
        organization: 'Computer Science Society, UPSI',
        period: '2024/2025',
        description: 'Active member in organizing society events and activities.'
      }
    ];
  });

  const [skills, setSkills] = useState(() => {
    const saved = localStorage.getItem('skills');
    return saved ? JSON.parse(saved) : [
      {
        category: 'Programming Languages',
        items: ['Python', 'PHP', 'HTML', 'CSS']
      },
      {
        category: 'Databases',
        items: ['MySQL']
      }
    ];
  });

  const [awards, setAwards] = useState(() => {
    const saved = localStorage.getItem('awards');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        title: 'Dean\'s List',
        year: '2024',
        description: 'Academic excellence award'
      }
    ];
  });

  const [references, setReferences] = useState(() => {
    const saved = localStorage.getItem('references');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        name: 'Dr. Nor Masharah Binti Husain',
        position: 'Lecturer',
        organization: 'Universiti Pendidikan Sultan Idris (UPSI)',
        email: 'masharah@meta.upsi.edu.my',
        phone: '+60 5-450 6000'
      },
      {
        id: 2,
        name: 'Available upon request',
        position: '-',
        organization: '-',
        email: '-',
        phone: '-'
      }
    ];
  });

  // Form states
  const [newEducation, setNewEducation] = useState({ institution: '', degree: '', year: '', courses: '' });
  const [newExperience, setNewExperience] = useState({ title: '', organization: '', period: '', description: '' });
  const [newSkill, setNewSkill] = useState({ category: '', skill_name: '' });
  const [newAward, setNewAward] = useState({ title: '', year: '', description: '' });
  const [newReference, setNewReference] = useState({ name: '', position: '', organization: '', email: '', phone: '' });

  // Edit states
  const [editingEducation, setEditingEducation] = useState(null);
  const [editingExperience, setEditingExperience] = useState(null);
  const [editingSkill, setEditingSkill] = useState(null);
  const [editingAward, setEditingAward] = useState(null);
  const [editingReference, setEditingReference] = useState(null);

  // ========== PERSONAL INFO ==========
  const handlePersonalInfoSave = () => {
    localStorage.setItem('personalInfo', JSON.stringify(personalInfo));
    toast.success('✅ Personal information saved!');
  };

  // ========== EDUCATION CRUD ==========
  const handleAddEducation = () => {
    const newId = education.length > 0 ? Math.max(...education.map(e => e.id)) + 1 : 1;
    const newEdu = { ...newEducation, id: newId };
    const updatedEducation = [...education, newEdu];
    setEducation(updatedEducation);
    localStorage.setItem('education', JSON.stringify(updatedEducation));
    setNewEducation({ institution: '', degree: '', year: '', courses: '' });
    toast.success('✅ Education added!');
  };

  const handleEditEducation = (edu) => {
    setEditingEducation(edu);
    setNewEducation({
      institution: edu.institution,
      degree: edu.degree,
      year: edu.year,
      courses: edu.courses
    });
  };

  const handleUpdateEducation = () => {
    const updatedEducation = education.map(edu => 
      edu.id === editingEducation.id ? { ...newEducation, id: editingEducation.id } : edu
    );
    setEducation(updatedEducation);
    localStorage.setItem('education', JSON.stringify(updatedEducation));
    setEditingEducation(null);
    setNewEducation({ institution: '', degree: '', year: '', courses: '' });
    toast.success('✅ Education updated!');
  };

  const handleCancelEditEducation = () => {
    setEditingEducation(null);
    setNewEducation({ institution: '', degree: '', year: '', courses: '' });
  };

  const handleDeleteEducation = (id) => {
    const updatedEducation = education.filter(item => item.id !== id);
    setEducation(updatedEducation);
    localStorage.setItem('education', JSON.stringify(updatedEducation));
    toast.success('✅ Education deleted!');
  };

  // ========== EXPERIENCE CRUD ==========
  const handleAddExperience = () => {
    const newId = experiences.length > 0 ? Math.max(...experiences.map(e => e.id)) + 1 : 1;
    const newExp = { ...newExperience, id: newId };
    const updatedExperiences = [...experiences, newExp];
    setExperiences(updatedExperiences);
    localStorage.setItem('experiences', JSON.stringify(updatedExperiences));
    setNewExperience({ title: '', organization: '', period: '', description: '' });
    toast.success('✅ Experience added!');
  };

  const handleEditExperience = (exp) => {
    setEditingExperience(exp);
    setNewExperience({
      title: exp.title,
      organization: exp.organization,
      period: exp.period,
      description: exp.description
    });
  };

  const handleUpdateExperience = () => {
    const updatedExperiences = experiences.map(exp => 
      exp.id === editingExperience.id ? { ...newExperience, id: editingExperience.id } : exp
    );
    setExperiences(updatedExperiences);
    localStorage.setItem('experiences', JSON.stringify(updatedExperiences));
    setEditingExperience(null);
    setNewExperience({ title: '', organization: '', period: '', description: '' });
    toast.success('✅ Experience updated!');
  };

  const handleCancelEditExperience = () => {
    setEditingExperience(null);
    setNewExperience({ title: '', organization: '', period: '', description: '' });
  };

  const handleDeleteExperience = (id) => {
    const updatedExperiences = experiences.filter(item => item.id !== id);
    setExperiences(updatedExperiences);
    localStorage.setItem('experiences', JSON.stringify(updatedExperiences));
    toast.success('✅ Experience deleted!');
  };

  // ========== SKILLS CRUD ==========
  const handleAddSkill = () => {
    const existingCategory = skills.find(s => s.category === newSkill.category);
    let updatedSkills;
    
    if (existingCategory) {
      updatedSkills = skills.map(skill => 
        skill.category === newSkill.category 
          ? { ...skill, items: [...skill.items, newSkill.skill_name] }
          : skill
      );
    } else {
      updatedSkills = [...skills, { 
        category: newSkill.category, 
        items: [newSkill.skill_name] 
      }];
    }
    
    setSkills(updatedSkills);
    localStorage.setItem('skills', JSON.stringify(updatedSkills));
    setNewSkill({ category: '', skill_name: '' });
    toast.success('✅ Skill added!');
  };

  const handleEditSkill = (category, skillIndex) => {
    const skillToEdit = skills.find(s => s.category === category);
    if (skillToEdit) {
      setEditingSkill({ category, skillIndex });
      setNewSkill({ category, skill_name: skillToEdit.items[skillIndex] });
    }
  };

  const handleUpdateSkill = () => {
    if (editingSkill) {
      const updatedSkills = [...skills];
      const categoryIndex = updatedSkills.findIndex(s => s.category === editingSkill.category);
      
      if (categoryIndex !== -1) {
        // Remove from old category
        updatedSkills[categoryIndex].items.splice(editingSkill.skillIndex, 1);
        
        // If category becomes empty, remove it
        if (updatedSkills[categoryIndex].items.length === 0) {
          updatedSkills.splice(categoryIndex, 1);
        }
      }

      // Add to new category
      const newCategoryIndex = updatedSkills.findIndex(s => s.category === newSkill.category);
      if (newCategoryIndex !== -1) {
        updatedSkills[newCategoryIndex].items.push(newSkill.skill_name);
      } else {
        updatedSkills.push({ 
          category: newSkill.category, 
          items: [newSkill.skill_name] 
        });
      }

      setSkills(updatedSkills);
      localStorage.setItem('skills', JSON.stringify(updatedSkills));
      setEditingSkill(null);
      setNewSkill({ category: '', skill_name: '' });
      toast.success('✅ Skill updated!');
    }
  };

  const handleDeleteSkill = (category, skillIndex) => {
    const updatedSkills = [...skills];
    const categoryIndex = updatedSkills.findIndex(s => s.category === category);
    
    if (categoryIndex !== -1) {
      updatedSkills[categoryIndex].items.splice(skillIndex, 1);
      
      // If category becomes empty, remove it
      if (updatedSkills[categoryIndex].items.length === 0) {
        updatedSkills.splice(categoryIndex, 1);
      }
      
      setSkills(updatedSkills);
      localStorage.setItem('skills', JSON.stringify(updatedSkills));
      toast.success('✅ Skill deleted!');
    }
  };

  const handleCancelEditSkill = () => {
    setEditingSkill(null);
    setNewSkill({ category: '', skill_name: '' });
  };

  // ========== AWARDS CRUD ==========
  const handleAddAward = () => {
    const newId = awards.length > 0 ? Math.max(...awards.map(a => a.id)) + 1 : 1;
    const newAwardItem = { ...newAward, id: newId };
    const updatedAwards = [...awards, newAwardItem];
    setAwards(updatedAwards);
    localStorage.setItem('awards', JSON.stringify(updatedAwards));
    setNewAward({ title: '', year: '', description: '' });
    toast.success('✅ Award added!');
  };

  const handleEditAward = (award) => {
    setEditingAward(award);
    setNewAward({
      title: award.title,
      year: award.year,
      description: award.description
    });
  };

  const handleUpdateAward = () => {
    const updatedAwards = awards.map(award => 
      award.id === editingAward.id ? { ...newAward, id: editingAward.id } : award
    );
    setAwards(updatedAwards);
    localStorage.setItem('awards', JSON.stringify(updatedAwards));
    setEditingAward(null);
    setNewAward({ title: '', year: '', description: '' });
    toast.success('✅ Award updated!');
  };

  const handleCancelEditAward = () => {
    setEditingAward(null);
    setNewAward({ title: '', year: '', description: '' });
  };

  const handleDeleteAward = (id) => {
    const updatedAwards = awards.filter(item => item.id !== id);
    setAwards(updatedAwards);
    localStorage.setItem('awards', JSON.stringify(updatedAwards));
    toast.success('✅ Award deleted!');
  };

  // ========== REFERENCES CRUD ==========
  const handleAddReference = () => {
    const newId = references.length > 0 ? Math.max(...references.map(r => r.id)) + 1 : 1;
    const newRef = { ...newReference, id: newId };
    const updatedReferences = [...references, newRef];
    setReferences(updatedReferences);
    localStorage.setItem('references', JSON.stringify(updatedReferences));
    setNewReference({ name: '', position: '', organization: '', email: '', phone: '' });
    toast.success('✅ Reference added!');
  };

  const handleEditReference = (ref) => {
    setEditingReference(ref);
    setNewReference({
      name: ref.name,
      position: ref.position,
      organization: ref.organization,
      email: ref.email,
      phone: ref.phone
    });
  };

  const handleUpdateReference = () => {
    const updatedReferences = references.map(ref => 
      ref.id === editingReference.id ? { ...newReference, id: editingReference.id } : ref
    );
    setReferences(updatedReferences);
    localStorage.setItem('references', JSON.stringify(updatedReferences));
    setEditingReference(null);
    setNewReference({ name: '', position: '', organization: '', email: '', phone: '' });
    toast.success('✅ Reference updated!');
  };

  const handleCancelEditReference = () => {
    setEditingReference(null);
    setNewReference({ name: '', position: '', organization: '', email: '', phone: '' });
  };

  const handleDeleteReference = (id) => {
    const updatedReferences = references.filter(item => item.id !== id);
    setReferences(updatedReferences);
    localStorage.setItem('references', JSON.stringify(updatedReferences));
    toast.success('✅ Reference deleted!');
  };

  const initializeSampleData = () => {
    // Set semua data sample
    const samplePersonalInfo = {
      name: 'NURUL INSYIRAH BINTI IZWAN ARAFFAD',
      email: 'nurulinsyirahuniversiti@gmail.com',
      phone: '017-2442436',
      address: 'No 12 Jalan Ecohill 3/3D, Setia Ecohill, 43500 Semenyih, Selangor',
      portfolio: 'https://nurulinsyirah.github.io/portfolio/',
      objective: 'Motivated Diploma in Computer Science student seeking an internship to gain hands-on experience in a real-world work environment. Eager to learn new skills, enhance communication abilities, and contribute positively to an organization.'
    };

    const sampleEducation = [
      {
        id: 1,
        institution: 'SULTAN IDRIS EDUCATION UNIVERSITY (UPSI)',
        degree: 'Diploma in Computer Science',
        year: '2024 – Present',
        courses: 'Web Development, Database Design, Data Structures & Algorithms, Computer Networks, Operating Systems, Object-Oriented Programming'
      },
      {
        id: 2,
        institution: 'SMK ENGKU HUSAIN, SEMENYIH',
        degree: 'Sijil Pelajaran Malaysia (SPM) – Excellent Results',
        year: '2021',
        courses: ''
      }
    ];

    const sampleExperiences = [
      {
        id: 1,
        title: 'Head of Alumni, Academic & Public Relations',
        organization: 'Computer Science Society, UPSI',
        period: '2025/2026',
        description: 'Leading committee for alumni relations, academic programs, and public relations activities.'
      },
      {
        id: 2,
        title: 'Executive Committee Member',
        organization: 'Computer Science Society, UPSI',
        period: '2024/2025',
        description: 'Active member in organizing society events and activities.'
      }
    ];

    const sampleSkills = [
      {
        category: 'Programming Languages',
        items: ['Python', 'PHP', 'HTML', 'CSS']
      },
      {
        category: 'Databases',
        items: ['MySQL']
      },
      {
        category: 'Tools & Software',
        items: ['Visual Studio Code', 'Microsoft Word (Advanced)', 'Canva (Advanced)']
      }
    ];

    const sampleAwards = [
      {
        id: 1,
        title: 'Dean\'s List',
        year: '2024',
        description: 'Academic excellence award'
      },
      {
        id: 2,
        title: 'AI Bootcamp: Building Smarter Solutions',
        year: '2024',
        description: 'Completed intensive AI training program'
      }
    ];

    const sampleReferences = [
      {
        id: 1,
        name: 'Dr. Nor Masharah Binti Husain',
        position: 'Lecturer',
        organization: 'Universiti Pendidikan Sultan Idris (UPSI)',
        email: 'masharah@meta.upsi.edu.my',
        phone: '+60 5-450 6000'
      },
      {
        id: 2,
        name: 'Available upon request',
        position: '-',
        organization: '-',
        email: '-',
        phone: '-'
      }
    ];

    // Save to localStorage
    localStorage.setItem('personalInfo', JSON.stringify(samplePersonalInfo));
    localStorage.setItem('education', JSON.stringify(sampleEducation));
    localStorage.setItem('experiences', JSON.stringify(sampleExperiences));
    localStorage.setItem('skills', JSON.stringify(sampleSkills));
    localStorage.setItem('awards', JSON.stringify(sampleAwards));
    localStorage.setItem('references', JSON.stringify(sampleReferences));

    // Update state
    setPersonalInfo(samplePersonalInfo);
    setEducation(sampleEducation);
    setExperiences(sampleExperiences);
    setSkills(sampleSkills);
    setAwards(sampleAwards);
    setReferences(sampleReferences);

    toast.success('✅ Sample data initialized!');
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ color: '#4a5568', marginBottom: '10px' }}>Admin Panel</h1>
      <p style={{ color: '#718096', marginBottom: '30px' }}>
        Manage all sections of your e-portfolio. All changes are saved to browser storage.
      </p>

      {/* Tab Navigation */}
      <div style={{ 
        display: 'flex', 
        gap: '10px', 
        marginBottom: '30px',
        borderBottom: '1px solid #e2e8f0',
        paddingBottom: '10px'
      }}>
        {['personal', 'education', 'experience', 'skills', 'awards', 'references'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '10px 20px',
              background: activeTab === tab ? '#667eea' : 'white',
              color: activeTab === tab ? 'white' : '#4a5568',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '600',
              textTransform: 'capitalize'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Initialize Button */}
      <div style={{ marginBottom: '30px' }}>
        <button
          onClick={initializeSampleData}
          style={{
            background: '#805ad5',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          📋 Initialize Sample Data
        </button>
        <p style={{ fontSize: '12px', color: '#718096', marginTop: '5px' }}>
          Click to populate with sample data
        </p>
      </div>

      {/* Personal Info Tab */}
      {activeTab === 'personal' && (
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '30px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
        }}>
          <h2 style={{ color: '#4a5568', marginBottom: '20px' }}>Personal Information</h2>
          
          <div style={{ display: 'grid', gap: '20px', marginBottom: '30px' }}>
            {Object.entries(personalInfo).map(([key, value]) => (
              <div key={key}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568', textTransform: 'capitalize' }}>
                  {key.replace(/([A-Z])/g, ' $1')}
                </label>
                {key === 'objective' ? (
                  <textarea
                    value={value || ''}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, [key]: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #e2e8f0',
                      borderRadius: '6px',
                      fontSize: '16px',
                      minHeight: '120px'
                    }}
                  />
                ) : (
                  <input
                    type="text"
                    value={value || ''}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, [key]: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #e2e8f0',
                      borderRadius: '6px',
                      fontSize: '16px'
                    }}
                  />
                )}
              </div>
            ))}
          </div>
          
          <button
            onClick={handlePersonalInfoSave}
            style={{
              background: '#48bb78',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '6px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            💾 Save Personal Information
          </button>
        </div>
      )}

      {/* Education Tab */}
      {activeTab === 'education' && (
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '30px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
        }}>
          <h2 style={{ color: '#4a5568', marginBottom: '20px' }}>Education</h2>
          
          {/* Add/Edit Education Form */}
          <div style={{ 
            background: '#f7fafc', 
            padding: '20px', 
            borderRadius: '8px',
            marginBottom: '30px'
          }}>
            <h3 style={{ color: '#4a5568', marginBottom: '15px' }}>
              {editingEducation ? 'Edit Education' : 'Add New Education'}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px', marginBottom: '15px' }}>
              <input
                type="text"
                placeholder="Institution"
                value={newEducation.institution}
                onChange={(e) => setNewEducation({ ...newEducation, institution: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
              />
              <input
                type="text"
                placeholder="Degree"
                value={newEducation.degree}
                onChange={(e) => setNewEducation({ ...newEducation, degree: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
              />
              <input
                type="text"
                placeholder="Year"
                value={newEducation.year}
                onChange={(e) => setNewEducation({ ...newEducation, year: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
              />
              <input
                type="text"
                placeholder="Courses (comma separated)"
                value={newEducation.courses}
                onChange={(e) => setNewEducation({ ...newEducation, courses: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              {editingEducation ? (
                <>
                  <button
                    onClick={handleUpdateEducation}
                    style={{
                      background: '#48bb78',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    💾 Update Education
                  </button>
                  <button
                    onClick={handleCancelEditEducation}
                    style={{
                      background: '#718096',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    ❌ Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={handleAddEducation}
                  style={{
                    background: '#4299e1',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  ➕ Add Education
                </button>
              )}
            </div>
          </div>

          {/* Education List */}
          <div>
            <h3 style={{ color: '#4a5568', marginBottom: '15px' }}>Existing Education</h3>
            {education.length === 0 ? (
              <p style={{ color: '#718096' }}>No education entries yet.</p>
            ) : (
              education.map((edu) => (
                <div key={edu.id} style={{ 
                  padding: '15px', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '6px',
                  marginBottom: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div style={{ flex: 1 }}>
                    <strong>{edu.institution}</strong> - {edu.degree} ({edu.year})
                    {edu.courses && (
                      <p style={{ fontSize: '14px', color: '#718096', marginTop: '5px' }}>
                        Courses: {edu.courses}
                      </p>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      onClick={() => handleEditEducation(edu)}
                      style={{
                        background: '#d69e2e',
                        color: 'white',
                        border: 'none',
                        padding: '5px 10px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteEducation(edu.id)}
                      style={{
                        background: '#e53e3e',
                        color: 'white',
                        border: 'none',
                        padding: '5px 10px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Experience Tab */}
      {activeTab === 'experience' && (
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '30px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
        }}>
          <h2 style={{ color: '#4a5568', marginBottom: '20px' }}>Experiences</h2>
          
          {/* Add/Edit Experience Form */}
          <div style={{ 
            background: '#f7fafc', 
            padding: '20px', 
            borderRadius: '8px',
            marginBottom: '30px'
          }}>
            <h3 style={{ color: '#4a5568', marginBottom: '15px' }}>
              {editingExperience ? 'Edit Experience' : 'Add New Experience'}
            </h3>
            <div style={{ display: 'grid', gap: '15px', marginBottom: '15px' }}>
              <input
                type="text"
                placeholder="Title"
                value={newExperience.title}
                onChange={(e) => setNewExperience({ ...newExperience, title: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
              />
              <input
                type="text"
                placeholder="Organization"
                value={newExperience.organization}
                onChange={(e) => setNewExperience({ ...newExperience, organization: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
              />
              <input
                type="text"
                placeholder="Period"
                value={newExperience.period}
                onChange={(e) => setNewExperience({ ...newExperience, period: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
              />
              <textarea
                placeholder="Description"
                value={newExperience.description}
                onChange={(e) => setNewExperience({ ...newExperience, description: e.target.value })}
                style={{ 
                  padding: '10px', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '4px',
                  minHeight: '80px'
                }}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              {editingExperience ? (
                <>
                  <button
                    onClick={handleUpdateExperience}
                    style={{
                      background: '#48bb78',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    💾 Update Experience
                  </button>
                  <button
                    onClick={handleCancelEditExperience}
                    style={{
                      background: '#718096',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    ❌ Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={handleAddExperience}
                  style={{
                    background: '#4299e1',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  ➕ Add Experience
                </button>
              )}
            </div>
          </div>

          {/* Experience List */}
          <div>
            <h3 style={{ color: '#4a5568', marginBottom: '15px' }}>Existing Experiences</h3>
            {experiences.length === 0 ? (
              <p style={{ color: '#718096' }}>No experience entries yet.</p>
            ) : (
              experiences.map((exp) => (
                <div key={exp.id} style={{ 
                  padding: '15px', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '6px',
                  marginBottom: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div style={{ flex: 1 }}>
                    <strong>{exp.title}</strong> at {exp.organization} ({exp.period})
                    <p style={{ fontSize: '14px', color: '#718096', marginTop: '5px' }}>
                      {exp.description}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      onClick={() => handleEditExperience(exp)}
                      style={{
                        background: '#d69e2e',
                        color: 'white',
                        border: 'none',
                        padding: '5px 10px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteExperience(exp.id)}
                      style={{
                        background: '#e53e3e',
                        color: 'white',
                        border: 'none',
                        padding: '5px 10px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Skills Tab */}
      {activeTab === 'skills' && (
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '30px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
        }}>
          <h2 style={{ color: '#4a5568', marginBottom: '20px' }}>Skills</h2>
          
          {/* Add/Edit Skill Form */}
          <div style={{ 
            background: '#f7fafc', 
            padding: '20px', 
            borderRadius: '8px',
            marginBottom: '30px'
          }}>
            <h3 style={{ color: '#4a5568', marginBottom: '15px' }}>
              {editingSkill ? 'Edit Skill' : 'Add New Skill'}
            </h3>
            <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
              <input
                type="text"
                placeholder="Category (e.g., Programming Languages)"
                value={newSkill.category}
                onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                style={{ 
                  flex: 1, 
                  padding: '10px', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '4px' 
                }}
              />
              <input
                type="text"
                placeholder="Skill Name (e.g., Python)"
                value={newSkill.skill_name}
                onChange={(e) => setNewSkill({ ...newSkill, skill_name: e.target.value })}
                style={{ 
                  flex: 1, 
                  padding: '10px', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '4px' 
                }}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              {editingSkill ? (
                <>
                  <button
                    onClick={handleUpdateSkill}
                    style={{
                      background: '#48bb78',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    💾 Update Skill
                  </button>
                  <button
                    onClick={handleCancelEditSkill}
                    style={{
                      background: '#718096',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    ❌ Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={handleAddSkill}
                  style={{
                    background: '#4299e1',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  ➕ Add Skill
                </button>
              )}
            </div>
          </div>

          {/* Skills List */}
          <div>
            <h3 style={{ color: '#4a5568', marginBottom: '15px' }}>Existing Skills</h3>
            {skills.length === 0 ? (
              <p style={{ color: '#718096' }}>No skills added yet.</p>
            ) : (
              skills.map((skillGroup, categoryIndex) => (
                <div key={categoryIndex} style={{ marginBottom: '20px' }}>
                  <h4 style={{ color: '#4a5568', marginBottom: '10px' }}>{skillGroup.category}</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {skillGroup.items.map((skill, skillIndex) => (
                      <div key={skillIndex} style={{ position: 'relative' }}>
                        <span style={{
                          background: '#bee3f8',
                          color: '#2c5282',
                          padding: '8px 16px',
                          borderRadius: '20px',
                          fontSize: '14px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '5px'
                        }}>
                          {skill}
                          <div style={{ display: 'flex', gap: '5px', marginLeft: '5px' }}>
                            <button
                              onClick={() => handleEditSkill(skillGroup.category, skillIndex)}
                              style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#2c5282',
                                cursor: 'pointer',
                                fontSize: '12px',
                                padding: '2px 5px'
                              }}
                            >
                              ✏️
                            </button>
                            <button
                              onClick={() => handleDeleteSkill(skillGroup.category, skillIndex)}
                              style={{
                                background: 'transparent',
                                border: 'none',
                                color: '#e53e3e',
                                cursor: 'pointer',
                                fontSize: '12px',
                                padding: '2px 5px'
                              }}
                            >
                              🗑️
                            </button>
                          </div>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Awards Tab */}
      {activeTab === 'awards' && (
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '30px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
        }}>
          <h2 style={{ color: '#4a5568', marginBottom: '20px' }}>Awards & Achievements</h2>
          
          {/* Add/Edit Award Form */}
          <div style={{ 
            background: '#f7fafc', 
            padding: '20px', 
            borderRadius: '8px',
            marginBottom: '30px'
          }}>
            <h3 style={{ color: '#4a5568', marginBottom: '15px' }}>
              {editingAward ? 'Edit Award' : 'Add New Award'}
            </h3>
            <div style={{ display: 'grid', gap: '15px', marginBottom: '15px' }}>
              <input
                type="text"
                placeholder="Award Title"
                value={newAward.title}
                onChange={(e) => setNewAward({ ...newAward, title: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
              />
              <input
                type="text"
                placeholder="Year"
                value={newAward.year}
                onChange={(e) => setNewAward({ ...newAward, year: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
              />
              <textarea
                placeholder="Description"
                value={newAward.description}
                onChange={(e) => setNewAward({ ...newAward, description: e.target.value })}
                style={{ 
                  padding: '10px', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '4px',
                  minHeight: '80px'
                }}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              {editingAward ? (
                <>
                  <button
                    onClick={handleUpdateAward}
                    style={{
                      background: '#48bb78',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    💾 Update Award
                  </button>
                  <button
                    onClick={handleCancelEditAward}
                    style={{
                      background: '#718096',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    ❌ Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={handleAddAward}
                  style={{
                    background: '#4299e1',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  ➕ Add Award
                </button>
              )}
            </div>
          </div>

          {/* Awards List */}
          <div>
            <h3 style={{ color: '#4a5568', marginBottom: '15px' }}>Existing Awards</h3>
            {awards.length === 0 ? (
              <p style={{ color: '#718096' }}>No awards added yet.</p>
            ) : (
              awards.map((award) => (
                <div key={award.id} style={{ 
                  padding: '15px', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '6px',
                  marginBottom: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div style={{ flex: 1 }}>
                    <strong>{award.title}</strong> ({award.year})
                    <p style={{ fontSize: '14px', color: '#718096', marginTop: '5px' }}>
                      {award.description}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      onClick={() => handleEditAward(award)}
                      style={{
                        background: '#d69e2e',
                        color: 'white',
                        border: 'none',
                        padding: '5px 10px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteAward(award.id)}
                      style={{
                        background: '#e53e3e',
                        color: 'white',
                        border: 'none',
                        padding: '5px 10px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* References Tab */}
      {activeTab === 'references' && (
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '30px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.08)'
        }}>
          <h2 style={{ color: '#4a5568', marginBottom: '20px' }}>References</h2>
          
          {/* Add/Edit Reference Form */}
          <div style={{ 
            background: '#f7fafc', 
            padding: '20px', 
            borderRadius: '8px',
            marginBottom: '30px'
          }}>
            <h3 style={{ color: '#4a5568', marginBottom: '15px' }}>
              {editingReference ? 'Edit Reference' : 'Add New Reference'}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px', marginBottom: '15px' }}>
              <input
                type="text"
                placeholder="Name"
                value={newReference.name}
                onChange={(e) => setNewReference({ ...newReference, name: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
              />
              <input
                type="text"
                placeholder="Position"
                value={newReference.position}
                onChange={(e) => setNewReference({ ...newReference, position: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
              />
              <input
                type="text"
                placeholder="Organization"
                value={newReference.organization}
                onChange={(e) => setNewReference({ ...newReference, organization: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
              />
              <input
                type="email"
                placeholder="Email"
                value={newReference.email}
                onChange={(e) => setNewReference({ ...newReference, email: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
              />
              <input
                type="text"
                placeholder="Phone"
                value={newReference.phone}
                onChange={(e) => setNewReference({ ...newReference, phone: e.target.value })}
                style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '4px' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              {editingReference ? (
                <>
                  <button
                    onClick={handleUpdateReference}
                    style={{
                      background: '#48bb78',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    💾 Update Reference
                  </button>
                  <button
                    onClick={handleCancelEditReference}
                    style={{
                      background: '#718096',
                      color: 'white',
                      border: 'none',
                      padding: '10px 20px',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    ❌ Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={handleAddReference}
                  style={{
                    background: '#4299e1',
                    color: 'white',
                    border: 'none',
                    padding: '10px 20px',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  ➕ Add Reference
                </button>
              )}
            </div>
          </div>

          {/* References List */}
          <div>
            <h3 style={{ color: '#4a5568', marginBottom: '15px' }}>Existing References</h3>
            {references.length === 0 ? (
              <p style={{ color: '#718096' }}>No references added yet.</p>
            ) : (
              references.map((ref) => (
                <div key={ref.id} style={{ 
                  padding: '15px', 
                  border: '1px solid #e2e8f0', 
                  borderRadius: '6px',
                  marginBottom: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div style={{ flex: 1 }}>
                    <strong>{ref.name}</strong>
                    <p style={{ fontSize: '14px', color: '#718096', marginTop: '5px' }}>
                      {ref.position} at {ref.organization}
                    </p>
                    <p style={{ fontSize: '14px', color: '#718096' }}>
                      📧 {ref.email} | 📞 {ref.phone}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      onClick={() => handleEditReference(ref)}
                      style={{
                        background: '#d69e2e',
                        color: 'white',
                        border: 'none',
                        padding: '5px 10px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteReference(ref.id)}
                      style={{
                        background: '#e53e3e',
                        color: 'white',
                        border: 'none',
                        padding: '5px 10px',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ========== MAIN APP ==========
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (token) => {
    localStorage.setItem('token', token || 'admin-token');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    window.location.href = '/';
  };

  return (
    <Router>
      <div className="App">
        <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />
        <ToastContainer 
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        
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