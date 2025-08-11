import express from 'express';
import bodyParser from 'body-parser';
import bookingsRoutes from './routes/bookingsRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());

// Register the bookings routes
app.use('/api/bookings', bookingsRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});