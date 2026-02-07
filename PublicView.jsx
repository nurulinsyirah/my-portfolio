import React from 'react';
import { 
  FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, 
  FiAward, FiBriefcase, FiBook, FiUser, FiCalendar,
  FiStar, FiCode, FiGlobe 
} from 'react-icons/fi';
import PrintButton from './PrintButton';

const PublicView = ({ cvData }) => {
  if (!cvData || Object.keys(cvData).length === 0) {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center' }}>
          <h2>Welcome to My E-Portfolio</h2>
          <p>CV data is currently being loaded...</p>
          <p>If this is your first time, please login to the admin panel to add your data.</p>
        </div>
      </div>
    );
  }

  const { 
    personalInfo = {}, 
    professionalObjective = '', 
    education = [], 
    workExperience = [], 
    awards = [], 
    skills = [], 
    references = [],
    lastUpdated 
  } = cvData;

  return (
    <div className="container">
      <div id="cv-content">
        {/* Print Button */}
        <PrintButton />

        {/* Header Section */}
        <div className="card" style={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'absolute', top: '0', right: '0', width: '200px', height: '200px', 
            background: 'rgba(255,255,255,0.1)', borderRadius: '50%', transform: 'translate(30%, -30%)' }}></div>
          
          <h1 style={{ color: 'white', fontSize: '2.8rem', marginBottom: '10px' }}>
            {personalInfo.name || 'Your Name'}
          </h1>
          <p style={{ fontSize: '1.3rem', opacity: 0.95, maxWidth: '800px', lineHeight: '1.6' }}>
            {professionalObjective || 'Professional objective goes here...'}
          </p>
          
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            gap: '25px', 
            marginTop: '30px',
            background: 'rgba(255,255,255,0.1)',
            padding: '20px',
            borderRadius: '10px',
            backdropFilter: 'blur(10px)'
          }}>
            {personalInfo.email && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: '1 1 200px' }}>
                <FiMail size={20} />
                <a href={`mailto:${personalInfo.email}`} style={{ color: 'white', textDecoration: 'none' }}>
                  {personalInfo.email}
                </a>
              </div>
            )}
            
            {personalInfo.phone && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: '1 1 200px' }}>
                <FiPhone size={20} />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            
            {personalInfo.address && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: '1 1 200px' }}>
                <FiMapPin size={20} />
                <span>{personalInfo.address}</span>
              </div>
            )}
            
            {personalInfo.linkedin && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: '1 1 200px' }}>
                <FiLinkedin size={20} />
                <a 
                  href={`https://${personalInfo.linkedin}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ color: 'white', textDecoration: 'none' }}
                >
                  LinkedIn Profile
                </a>
              </div>
            )}
            
            {personalInfo.github && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: '1 1 200px' }}>
                <FiGithub size={20} />
                <a 
                  href={`https://${personalInfo.github}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ color: 'white', textDecoration: 'none' }}
                >
                  GitHub Profile
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Education Section */}
        {education && education.length > 0 && (
          <div className="card">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FiBook /> Education
            </h2>
            {education.map((edu, index) => (
              <div key={index} style={{ 
                marginBottom: '25px', 
                paddingBottom: '25px', 
                borderBottom: index < education.length - 1 ? '1px solid #e2e8f0' : 'none' 
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                  <div>
                    <h3 style={{ color: '#2d3748', marginBottom: '5px' }}>{edu.institution}</h3>
                    <p style={{ fontSize: '1.1rem', color: '#4a5568', marginBottom: '8px' }}>
                      <strong>{edu.degree}</strong>
                    </p>
                  </div>
                  <div style={{ 
                    background: '#e6fffa', 
                    color: '#234e52', 
                    padding: '6px 15px', 
                    borderRadius: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}>
                    <FiCalendar size={14} />
                    <span>{edu.year}</span>
                  </div>
                </div>
                {edu.gpa && (
                  <p style={{ marginTop: '10px', color: '#718096' }}>
                    <strong>GPA/CGPA:</strong> {edu.gpa}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Work Experience Section */}
        {workExperience && workExperience.length > 0 && (
          <div className="card">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FiBriefcase /> Work Experience
            </h2>
            {workExperience.map((work, index) => (
              <div key={index} style={{ 
                marginBottom: '25px', 
                paddingBottom: '25px', 
                borderBottom: index < workExperience.length - 1 ? '1px solid #e2e8f0' : 'none' 
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                  <div>
                    <h3 style={{ color: '#2d3748', marginBottom: '5px' }}>{work.position}</h3>
                    <p style={{ fontSize: '1.1rem', color: '#4a5568', marginBottom: '8px' }}>
                      <strong>{work.company}</strong>
                    </p>
                  </div>
                  <div style={{ 
                    background: '#bee3f8', 
                    color: '#2c5282', 
                    padding: '6px 15px', 
                    borderRadius: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}>
                    <FiCalendar size={14} />
                    <span>{work.duration}</span>
                  </div>
                </div>
                <p style={{ marginTop: '10px', color: '#4a5568', lineHeight: '1.7' }}>
                  {work.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Awards Section */}
        {awards && awards.length > 0 && (
          <div className="card">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FiAward /> Awards & Honors
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
              {awards.map((award, index) => (
                <div key={index} style={{
                  background: 'linear-gradient(135deg, #f6e05e 0%, #d69e2e 100%)',
                  padding: '20px',
                  borderRadius: '10px',
                  color: '#744210'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <h4 style={{ color: '#744210', fontSize: '1.1rem' }}>{award.title}</h4>
                    <div style={{ 
                      background: 'rgba(255,255,255,0.3)', 
                      color: '#744210', 
                      padding: '4px 12px', 
                      borderRadius: '15px',
                      fontSize: '14px',
                      fontWeight: '600'
                    }}>
                      {award.year}
                    </div>
                  </div>
                  <p style={{ marginTop: '10px', fontSize: '15px' }}>{award.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills Section */}
        {skills && skills.length > 0 && (
          <div className="card">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FiCode /> Skills
            </h2>
            {skills.map((skillGroup, index) => (
              <div key={index} style={{ marginBottom: '30px' }}>
                <h3 style={{ color: '#4a5568', marginBottom: '15px', fontSize: '1.2rem' }}>
                  {skillGroup.category}
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  {skillGroup.items && skillGroup.items.map((skill, idx) => (
                    <span key={idx} style={{
                      background: index % 2 === 0 ? '#c6f6d5' : '#bee3f8',
                      color: index % 2 === 0 ? '#22543d' : '#2c5282',
                      padding: '10px 18px',
                      borderRadius: '25px',
                      fontSize: '15px',
                      fontWeight: '500',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      {index % 2 === 0 ? <FiStar size={14} /> : <FiGlobe size={14} />}
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* References Section */}
        {references && references.length > 0 && (
          <div className="card">
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FiUser /> References
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '25px' }}>
              {references.slice(0, 2).map((ref, index) => (
                <div key={index} style={{
                  background: '#f7fafc',
                  padding: '25px',
                  borderRadius: '10px',
                  border: '1px solid #e2e8f0'
                }}>
                  <h3 style={{ color: '#2d3748', marginBottom: '10px' }}>{ref.name}</h3>
                  <p style={{ color: '#4a5568', marginBottom: '8px', fontWeight: '500' }}>
                    {ref.position}
                  </p>
                  <p style={{ color: '#718096', marginBottom: '15px' }}>{ref.company}</p>
                  
                  <div style={{ marginTop: '20px' }}>
                    <p style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                      <FiMail size={16} />
                      <a href={`mailto:${ref.email}`} style={{ color: '#4299e1', textDecoration: 'none' }}>
                        {ref.email}
                      </a>
                    </p>
                    <p style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <FiPhone size={16} />
                      <span>{ref.phone}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{ 
          textAlign: 'center', 
          marginTop: '40px', 
          marginBottom: '30px', 
          color: '#a0aec0',
          fontSize: '14px',
          padding: '20px',
          borderTop: '1px solid #e2e8f0'
        }}>
          <p>© {new Date().getFullYear()} My E-Portfolio. All rights reserved.</p>
          {lastUpdated && (
            <p style={{ marginTop: '10px' }}>
              Last updated: {new Date(lastUpdated).toLocaleDateString('en-MY', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PublicView;