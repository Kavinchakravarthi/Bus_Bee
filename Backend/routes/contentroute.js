// routes/content.js
const express = require('express');
const router = express.Router();
const upload = require('../routes/imageupload');
const Content = require('../models/contentmodel');
const fs = require('fs');
const path = require('path');

// Initialize default content if none exists
const initializeContent = async () => {
  const count = await Content.countDocuments();
  if (count === 0) {
    const defaultContent = new Content({
      home: {
        banner1: '/assets/Images/bus26.png',
        banner2: '/assets/Images/bus27.jpg',
        banner3: '/assets/Images/bus30.png',
        welcomeText: "We're not just a booking platform - we're your travel partners on the road."
      },
      about: { 
        image: '/assets/Images/bus30.png',
        text1: 'About us text part 1',
        text2: 'About us text part 2',
        founders: [
          {
            name: 'Phanindra Sama',
            role: 'Co-Founder & Former CEO',
            image: '/assets/Images/bus33.jpg',
            bio: 'Visionary entrepreneur who pioneered online bus ticketing in India.',
            social: { linkedin: '#', twitter: '#' }
          },
          {
            name: 'Sudhakar Pasupunuri',
            role: 'Co-Founder & CTO',
            image: '/assets/Images/bus35.jpg',
            bio: 'Technology architect behind the platform.',
            social: { linkedin: '#', twitter: '#' }
          }
        ],
        milestones: [
          { year: '2006', event: 'Founded in Bangalore with a mission to simplify bus travel' },
          { year: '2008', event: 'Expanded operations to major Indian cities' },
          { year: '2013', event: 'Acquired by ibibo Group (Naspers)' },
          { year: '2018', event: 'Crossed 20 million tickets annually' },
          { year: '2023', event: 'Serving customers across 100,000+ routes' }
        ],
        stats: [
          { value: '20M+', label: 'Tickets annually', icon: 'ticket' },
          { value: '2,500+', label: 'Bus operators', icon: 'bus' },
          { value: '100K+', label: 'Routes covered', icon: 'map' },
          { value: '10M+', label: 'Happy customers', icon: 'user-group' }
        ]
      },
      services: {
        service1: '/assets/Images/bus30.jpg',
        service2: '/assets/Images/bus30.jpg',
        service3: '/assets/Images/bus30.jpg',
        features: [
          {
            title: 'Easy Booking',
            description: 'Our platform makes booking your bus tickets as easy as 1-2-3. No hassle, no confusion - just quick and secure bookings.',
            icon: 'ticket'
          },
          {
            title: 'Best Prices',
            description: 'We partner with hundreds of bus operators to bring you the best prices. No hidden charges, just transparent pricing.',
            icon: 'money'
          },
          {
            title: 'Safe Travel',
            description: 'Your safety is our priority. All our partner buses maintain high safety standards and regular sanitization protocols.',
            icon: 'shield'
          }
        ]
      }
    });
    await defaultContent.save();
  }
};

// Image upload endpoint
router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    
    // Return the full URL path to the uploaded image
    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ imageUrl });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Other routes remain the same...
router.get('/', async (req, res) => {
  try {
    const content = await Content.findOne();
    if (!content) {
      await initializeContent();
      const newContent = await Content.findOne();
      return res.json(newContent);
    }
    res.json(content);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/home', async (req, res) => {
  try {
    const content = await Content.findOne();
    if (!content) {
      return res.status(404).json({ message: 'Content not found' });
    }
    
    content.home = req.body;
    await content.save();
    
    res.json({ message: 'Home content updated successfully', content });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/about', async (req, res) => {
  try {
    const content = await Content.findOne();
    if (!content) {
      return res.status(404).json({ message: 'Content not found' });
    }
    
    content.about = req.body;
    await content.save();
    
    res.json({ message: 'About content updated successfully', content });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/services', async (req, res) => {
  try {
    const content = await Content.findOne();
    if (!content) {
      return res.status(404).json({ message: 'Content not found' });
    }
    
    content.services = req.body;
    await content.save();
    
    res.json({ message: 'Services content updated successfully', content });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;