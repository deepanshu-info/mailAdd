const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection String Options
const MONGO_URI = 'mongodb+srv://deepanshugupta899:ZxEBEU2tZW5sI9BF@cluster0.ki6bgeh.mongodb.net/hrMail';

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB successfully'))
  .catch((err) => console.error('Error connecting to MongoDB:', err));

// Define Schema & Model
const mailSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Mail = mongoose.model('Mail', mailSchema);

// GET API to fetch all saved mails
app.get('/api/mails', async (req, res) => {
  try {
    const mails = await Mail.find().sort({ createdAt: -1 });
    res.status(200).json(mails);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch mails' });
  }
});

// POST API to save a new mail
app.post('/api/mails', async (req, res) => {
  try {
    const { text } = req.body;
    
    if (!text) {
      return res.status(400).json({ error: 'Text content is required' });
    }

    const newMail = new Mail({ text });
    await newMail.save();

    res.status(201).json({ message: 'Mail saved successfully', mail: newMail });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save mail' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
