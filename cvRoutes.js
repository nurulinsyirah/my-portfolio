const express = require('express');
const router = express.Router();
const { promisePool } = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// ========== SIMPLE LOGIN (WORKING VERSION) ==========
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    console.log('🔐 Login attempt for:', username);
    
    // Hardcoded login untuk test (admin/12345)
    if (username === 'admin' && password === '12345') {
      const token = jwt.sign(
        { username: 'admin', role: 'admin' },
        process.env.JWT_SECRET || 'mysecretkey123',
        { expiresIn: '24h' }
      );
      
      console.log('✅ Login successful');
      return res.json({
        success: true,
        token: token,
        message: 'Login successful',
        user: { username: 'admin' }
      });
    }
    
    // Jika nak check dari database
    try {
      const [users] = await promisePool.query(
        'SELECT * FROM admin_users WHERE username = ?',
        [username]
      );
      
      if (users.length > 0) {
        const user = users[0];
        const validPassword = await bcrypt.compare(password, user.password);
        
        if (validPassword) {
          const token = jwt.sign(
            { id: user.id, username: user.username },
            process.env.JWT_SECRET || 'mysecretkey123',
            { expiresIn: '24h' }
          );
          
          console.log('✅ Database login successful');
          return res.json({
            success: true,
            token: token,
            message: 'Login successful',
            user: { id: user.id, username: user.username }
          });
        }
      }
    } catch (dbError) {
      console.log('⚠️ Database error, using hardcoded login');
    }
    
    // Login failed
    console.log('❌ Login failed for:', username);
    return res.status(401).json({
      success: false,
      message: 'Invalid username or password'
    });
    
  } catch (error) {
    console.error('❌ Login error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
});

// ========== GET CV DATA ==========
router.get('/cv', async (req, res) => {
  try {
    console.log('📄 Fetching CV data...');
    
    const [rows] = await promisePool.query(
      'SELECT * FROM cv_data ORDER BY last_updated DESC LIMIT 1'
    );
    
    if (rows.length === 0) {
      console.log('📭 No CV data found, returning empty');
      return res.json({ message: 'No CV data available' });
    }
    
    const row = rows[0];
    
    // Function untuk parse JSON data
    const parseJSON = (data) => {
      if (!data) return null;
      if (typeof data === 'string') {
        try {
          return JSON.parse(data);
        } catch (e) {
          console.error('Parse error:', e);
          return data;
        }
      }
      return data;
    };
    
    // Build CV data object
    const cvData = {
      id: row.id,
      personalInfo: parseJSON(row.personal_info) || {
        name: 'Your Name',
        email: 'email@example.com',
        phone: '+60 XXX XXXX',
        address: 'Your Address'
      },
      professionalObjective: row.professional_objective || 'Professional objective here',
      education: parseJSON(row.education) || [],
      workExperience: parseJSON(row.work_experience) || [],
      awards: parseJSON(row.awards) || [],
      skills: parseJSON(row.skills) || [],
      references: parseJSON(row.references_json) || [],
      lastUpdated: row.last_updated || new Date().toISOString()
    };
    
    console.log('✅ CV data sent successfully');
    res.json(cvData);
    
  } catch (error) {
    console.error('❌ CV fetch error:', error);
    // Return sample data jika error
    res.json({
      personalInfo: {
        name: "Sample Name",
        email: "sample@example.com",
        phone: "+60 12-345 6789",
        address: "Sample City, Malaysia"
      },
      professionalObjective: "Sample professional objective",
      education: [
        {
          institution: "Sample University",
          degree: "Bachelor of Sample Science",
          year: "2020-2024",
          gpa: "3.5/4.0"
        }
      ],
      workExperience: [],
      awards: [],
      skills: [],
      references: [],
      lastUpdated: new Date().toISOString()
    });
  }
});

// ========== UPDATE CV DATA ==========
router.put('/cv', async (req, res) => {
  try {
    console.log('✏️ Updating CV data...');
    
    // Check authorization
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
      return res.status(401).json({ error: 'No authorization token' });
    }
    
    const token = authHeader.replace('Bearer ', '');
    
    try {
      // Verify token
      jwt.verify(token, process.env.JWT_SECRET || 'mysecretkey123');
    } catch (tokenError) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    
    const {
      personalInfo,
      professionalObjective,
      education,
      workExperience,
      awards,
      skills,
      references
    } = req.body;
    
    // Check if data exists
    const [existing] = await promisePool.query(
      'SELECT id FROM cv_data LIMIT 1'
    );
    
    if (existing.length > 0) {
      // Update existing
      await promisePool.query(
        `UPDATE cv_data SET 
          personal_info = ?,
          professional_objective = ?,
          education = ?,
          work_experience = ?,
          awards = ?,
          skills = ?,
          references_json = ?
        WHERE id = ?`,
        [
          JSON.stringify(personalInfo),
          professionalObjective,
          JSON.stringify(education),
          JSON.stringify(workExperience),
          JSON.stringify(awards),
          JSON.stringify(skills),
          JSON.stringify(references),
          existing[0].id
        ]
      );
    } else {
      // Insert new
      await promisePool.query(
        `INSERT INTO cv_data 
          (personal_info, professional_objective, education, work_experience, awards, skills, references_json) 
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          JSON.stringify(personalInfo),
          professionalObjective,
          JSON.stringify(education),
          JSON.stringify(workExperience),
          JSON.stringify(awards),
          JSON.stringify(skills),
          JSON.stringify(references)
        ]
      );
    }
    
    console.log('✅ CV updated successfully');
    res.json({ 
      success: true, 
      message: 'CV updated successfully',
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('❌ Update error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to update CV',
      details: error.message 
    });
  }
});

// ========== TEST ENDPOINT ==========
router.get('/test', (req, res) => {
  res.json({ 
    message: 'CV Routes are working!',
    endpoints: {
      'POST /login': 'Admin login',
      'GET /cv': 'Get CV data',
      'PUT /cv': 'Update CV data'
    }
  });
});

module.exports = router;