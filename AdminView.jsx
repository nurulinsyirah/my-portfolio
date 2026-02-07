import React, { useState, useEffect } from 'react';
import { FiSave, FiRefreshCw, FiTrash2, FiPlus, FiX } from 'react-icons/fi';

const AdminView = ({ cvData, onUpdate, onRefresh }) => {
  const [formData, setFormData] = useState({
    personalInfo: {
      name: '',
      email: '',
      phone: '',
      address: '',
      linkedin: '',
      github: ''
    },
    professionalObjective: '',
    education: [],
    workExperience: [],
    awards: [],
    skills: [],
    references: []
  });
  const [editingIndex, setEditingIndex] = useState({ type: null, index: null });
  const [tempItem, setTempItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Initialize form with CV data
  useEffect(() => {
    if (cvData && Object.keys(cvData).length > 0) {
      setFormData({
        personalInfo: cvData.personalInfo || formData.personalInfo,
        professionalObjective: cvData.professionalObjective || '',
        education: cvData.education || [],
        workExperience: cvData.workExperience || [],
        awards: cvData.awards || [],
        skills: cvData.skills || [],
        references: cvData.references || []
      });
    }
  }, [cvData]);

  const handleInputChange = (section, field, value) => {
    if (section === 'personalInfo') {
      setFormData(prev => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          [field]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleArrayItemChange = (type, index, field, value) => {
    setFormData(prev => {
      const newArray = [...prev[type]];
      newArray[index] = {
        ...newArray[index],
        [field]: value
      };
      return {
        ...prev,
        [type]: newArray
      };
    });
  };

  const handleAddItem = (type) => {
    const defaultItems = {
      education: { institution: '', degree: '', year: '', gpa: '' },
      workExperience: { company: '', position: '', duration: '', description: '' },
      awards: { title: '', year: '', description: '' },
      skills: { category: '', items: [] },
      references: { name: '', position: '', company: '', email: '', phone: '' }
    };

    setFormData(prev => ({
      ...prev,
      [type]: [...prev[type], { ...defaultItems[type] }]
    }));
  };

  const handleRemoveItem = (type, index) => {
    setFormData(prev => {
      const newArray = [...prev[type]];
      newArray.splice(index, 1);
      return {
        ...prev,
        [type]: newArray
      };
    });
  };

  const handleAddSkillItem = (skillIndex, skillValue) => {
    if (!skillValue.trim()) return;
    
    setFormData(prev => {
      const newSkills = [...prev.skills];
      if (!newSkills[skillIndex].items) {
        newSkills[skillIndex].items = [];
      }
      newSkills[skillIndex].items.push(skillValue.trim());
      return {
        ...prev,
        skills: newSkills
      };
    });
  };

  const handleRemoveSkillItem = (skillIndex, itemIndex) => {
    setFormData(prev => {
      const newSkills = [...prev.skills];
      newSkills[skillIndex].items.splice(itemIndex, 1);
      return {
        ...prev,
        skills: newSkills
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    try {
      const success = await onUpdate(formData);
      if (success) {
        setMessage('✅ CV updated successfully!');
      } else {
        setMessage('❌ Failed to update CV');
      }
    } catch (error) {
      setMessage('❌ Error updating CV');
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(''), 5000);
    }
  };

  const renderArraySection = (title, type, fields) => {
    return (
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>{title}</h2>
          <button 
            type="button" 
            onClick={() => handleAddItem(type)}
            className="btn btn-success"
            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <FiPlus /> Add New
          </button>
        </div>

        {formData[type].length === 0 ? (
          <p style={{ color: '#a0aec0', textAlign: 'center', padding: '20px' }}>
            No {title.toLowerCase()} added yet. Click "Add New" to add one.
          </p>
        ) : (
          formData[type].map((item, index) => (
            <div key={index} style={{ 
              background: '#f8fafc', 
              padding: '20px', 
              borderRadius: '8px', 
              marginBottom: '15px',
              border: '1px solid #e2e8f0'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h3 style={{ fontSize: '1.1rem', color: '#4a5568' }}>
                  {type === 'education' ? item.institution || `Education ${index + 1}` :
                   type === 'workExperience' ? item.company || `Work Experience ${index + 1}` :
                   type === 'awards' ? item.title || `Award ${index + 1}` :
                   type === 'skills' ? item.category || `Skill Category ${index + 1}` :
                   item.name || `Reference ${index + 1}`}
                </h3>
                <button
                  type="button"
                  onClick={() => handleRemoveItem(type, index)}
                  className="btn btn-danger"
                  style={{ padding: '6px 12px', fontSize: '14px' }}
                >
                  <FiTrash2 /> Remove
                </button>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
                {fields.map((field) => (
                  <div className="form-group" key={field.name}>
                    <label htmlFor={`${type}-${index}-${field.name}`}>
                      {field.label}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea
                        id={`${type}-${index}-${field.name}`}
                        className="form-control"
                        value={item[field.name] || ''}
                        onChange={(e) => handleArrayItemChange(type, index, field.name, e.target.value)}
                        placeholder={field.placeholder}
                      />
                    ) : (
                      <input
                        type="text"
                        id={`${type}-${index}-${field.name}`}
                        className="form-control"
                        value={item[field.name] || ''}
                        onChange={(e) => handleArrayItemChange(type, index, field.name, e.target.value)}
                        placeholder={field.placeholder}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Special handling for skills items */}
              {type === 'skills' && (
                <div className="form-group" style={{ marginTop: '15px' }}>
                  <label>Skills (Press Enter to add)</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Type a skill and press Enter"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSkillItem(index, e.target.value);
                        e.target.value = '';
                      }
                    }}
                  />
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '10px' }}>
                    {item.items && item.items.map((skillItem, skillIdx) => (
                      <div key={skillIdx} style={{
                        background: '#c6f6d5',
                        color: '#22543d',
                        padding: '6px 15px',
                        borderRadius: '20px',
                        fontSize: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        {skillItem}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkillItem(index, skillIdx)}
                          style={{ background: 'none', border: 'none', color: '#22543d', cursor: 'pointer' }}
                        >
                          <FiX size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    );
  };

  return (
    <div className="admin-panel">
      <div className="container">
        <div className="card" style={{ background: '#4c51bf', color: 'white' }}>
          <h1 style={{ color: 'white' }}>Admin Panel</h1>
          <p>Manage your E-Portfolio CV content here. All changes will be saved to the database.</p>
        </div>

        {message && (
          <div className="card" style={{ 
            background: message.includes('✅') ? '#c6f6d5' : '#fed7d7',
            color: message.includes('✅') ? '#22543d' : '#9b2c2c'
          }}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Personal Information */}
          <div className="card">
            <h2>Personal Information</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
              {[
                { name: 'name', label: 'Full Name', placeholder: 'Enter your full name' },
                { name: 'email', label: 'Email Address', placeholder: 'your.email@example.com' },
                { name: 'phone', label: 'Phone Number', placeholder: '+60 12-345 6789' },
                { name: 'address', label: 'Address', placeholder: 'Kuala Lumpur, Malaysia' },
                { name: 'linkedin', label: 'LinkedIn Profile', placeholder: 'linkedin.com/in/username' },
                { name: 'github', label: 'GitHub Profile', placeholder: 'github.com/username' }
              ].map((field) => (
                <div className="form-group" key={field.name}>
                  <label htmlFor={field.name}>{field.label}</label>
                  <input
                    type="text"
                    id={field.name}
                    className="form-control"
                    value={formData.personalInfo[field.name] || ''}
                    onChange={(e) => handleInputChange('personalInfo', field.name, e.target.value)}
                    placeholder={field.placeholder}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Professional Objective */}
          <div className="card">
            <h2>Professional Objective</h2>
            <div className="form-group">
              <label htmlFor="professionalObjective">Career Objective Statement</label>
              <textarea
                id="professionalObjective"
                className="form-control"
                value={formData.professionalObjective}
                onChange={(e) => handleInputChange('', 'professionalObjective', e.target.value)}
                placeholder="A brief statement about your career goals and objectives..."
                rows={4}
              />
            </div>
          </div>

          {/* Education */}
          {renderArraySection('Education', 'education', [
            { name: 'institution', label: 'Institution', placeholder: 'University of Technology Malaysia' },
            { name: 'degree', label: 'Degree/Course', placeholder: 'Bachelor of Computer Science' },
            { name: 'year', label: 'Year', placeholder: '2019-2023' },
            { name: 'gpa', label: 'GPA/CGPA', placeholder: '3.8/4.0' }
          ])}

          {/* Work Experience */}
          {renderArraySection('Work Experience', 'workExperience', [
            { name: 'company', label: 'Company Name', placeholder: 'Tech Solutions Sdn Bhd' },
            { name: 'position', label: 'Position', placeholder: 'Frontend Developer' },
            { name: 'duration', label: 'Duration', placeholder: '2022-Present' },
            { name: 'description', label: 'Job Description', placeholder: 'Describe your responsibilities and achievements...', type: 'textarea' }
          ])}

          {/* Awards */}
          {renderArraySection('Awards & Honors', 'awards', [
            { name: 'title', label: 'Award Title', placeholder: 'Best Final Year Project' },
            { name: 'year', label: 'Year Received', placeholder: '2023' },
            { name: 'description', label: 'Description', placeholder: 'Brief description of the award...', type: 'textarea' }
          ])}

          {/* Skills */}
          {renderArraySection('Skills', 'skills', [
            { name: 'category', label: 'Skill Category', placeholder: 'Technical Skills, Soft Skills, etc.' }
          ])}

          {/* References */}
          {renderArraySection('References', 'references', [
            { name: 'name', label: 'Reference Name', placeholder: 'Dr. Ahmad Ali' },
            { name: 'position', label: 'Position', placeholder: 'Senior Lecturer' },
            { name: 'company', label: 'Company/Institution', placeholder: 'University of Technology Malaysia' },
            { name: 'email', label: 'Email Address', placeholder: 'ahmad.ali@utm.edu.my' },
            { name: 'phone', label: 'Phone Number', placeholder: '+60 3-1234 5678' }
          ])}

          {/* Submit Buttons */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                type="button"
                onClick={onRefresh}
                className="btn btn-secondary"
                style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
              >
                <FiRefreshCw /> Refresh Data
              </button>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => window.location.href = '/'}
                  className="btn btn-warning"
                >
                  View Public Site
                </button>
                
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                  style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
                >
                  <FiSave /> {loading ? 'Saving...' : 'Save All Changes'}
                </button>
              </div>
            </div>
            
            <p style={{ marginTop: '15px', color: '#718096', fontSize: '14px' }}>
              <strong>Note:</strong> After saving, changes will be immediately visible on the public site.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminView;