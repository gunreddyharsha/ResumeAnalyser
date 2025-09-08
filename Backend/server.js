const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const resumeRoutes = require('./routes/resumeRoutes');
app.use('/api/resumes', resumeRoutes);

app.get('/', (req, res) => res.send('Resume Analyzer Backend is running!'));

const PORT = process.env.DB_PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
