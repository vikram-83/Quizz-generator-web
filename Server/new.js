const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const SignUpModel = require('./models/SignUpSchema');
const Results = require('./models/ResultSchema');
require('dotenv').config();
const bcrypt = require('bcryptjs');

const app = express();
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:5174',
    'http://localhost:5173',
    'https://quizz-generator-web.vercel.app',
    'https://quizz-generator-web-git-main-vikram-83s-projects.vercel.app',
    'https://quizz-generator-web.onrender.com'],
  credentials: true
}));


const URL = process.env.MONGODB_URL;
const cleanUrl = URL.endsWith('/') ? URL.slice(0, -1) : URL;

mongoose.connect(`${cleanUrl}/UserDetails`)
    .then(() => {
        console.log("MongoDB connected");
    })
    .catch((err) => {
        console.log(`Failed to connect MongoDB ${cleanUrl}:`, err.message);
    });


app.get('/', (req, res) => {
  res.send('Backend is running!');
});

app.use('/user',require('./routes/auth'));
app.use('/results',require('./routes/results'));
app.use('/quiz', require('./routes/quiz'));


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server Running on port ${PORT}`);
});