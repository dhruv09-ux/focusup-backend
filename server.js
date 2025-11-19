const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Simple file-based email storage
app.post('/api/subscribe', (req, res) => {
  const { email } = req.body;
  
  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  try {
    const emailData = {
      email: email,
      timestamp: new Date().toISOString()
    };
    
    // Append to emails.txt file
    const emailLine = `${emailData.email} - ${emailData.timestamp}\n`;
    fs.appendFileSync('emails.txt', emailLine);
    
    res.status(200).json({ message: 'Subscribed successfully!' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Subscription failed' });
  }
});

app.get('/', (req, res) => {
  res.send('Focus Up Backend is running!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
