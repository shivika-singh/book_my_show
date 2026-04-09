const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route for testing
app.get('/', (req, res) => {
  res.send('BookMyShow Clone API is running...');
});

const movieRoutes = require('./routes/movieRoutes');
const streamRoutes = require('./routes/streamRoutes');
const eventRoutes = require('./routes/eventRoutes');
const showRoutes = require('./routes/showRoutes');
const userRoutes = require('./routes/userRoutes');

// Mount routes
app.use('/api/movies', movieRoutes);
app.use('/api/streams', streamRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/shows', showRoutes);
app.use('/api/users', userRoutes);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
