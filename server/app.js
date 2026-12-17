// app.js (server-side)
/* Load environment variables from a .env 
file using the dotenv package*/
require('dotenv').config();
/* Custom security utility
 Guarantees JWT_SECRET_KEY enviromental variable exists
 Generates one automatically if missing (dev)
 Prevents app from running insecurely */
const ensureJwtSecret = require('./config/ensureJwtKey');
ensureJwtSecret();// Ensures JWT secret key before anything else loads
// IMPORT REQUIRED MODULES AND PACKAGES
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/connect');
const authRoutes = require('./routes/authRoutes')
const userRoutes = require('./routes/userRoutes')
const alertRoutes = require('./routes/alertRoutes')
const tripRoutes = require('./routes/tripRoutes')
const port = process.env.PORT || 3001;

const app = express();// Create an Express application

//=====CHECK IF ALL THE ENVIRONMENTAL VARIABLES A PRESENT=========
// Conditional rendering to check if the environmental variables are missing
if (!port) {
    console.error('[ERROR: app.js] Port enviromental variable is missing');
    process.exit(1)
}


// =======GLOBAL MIDDLEWARE===============
app.use(express.json());
// Only allow requests from the React client (override with CLIENT_ORIGIN in .env)
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000' }));
app.use(helmet());
app.use(express.urlencoded({extended:true}))

// =======ROUTES===========
// Prefix all route modules with their base path.
app.use('/auth', authRoutes);
app.use('/users', userRoutes)
app.use('/alerts', alertRoutes)
app.use('/trips', tripRoutes)
// Fallback error handler (e.g. malformed JSON bodies) so the client always receives JSON
app.use((err, req, res, next) => {
    console.error('[ERROR: app.js] Unhandled error:', err.message);
    res.status(err.status || 500).json({ message: err.status === 400 ? 'Malformed request body' : 'Internal server error' });
});
// ================== MONGOOSE CONFIG ==================
// Disable strict populate to prevent errors
// when populating paths that are conditionally defined
mongoose.set('strictPopulate', false)

//=============START THE SERVER=============
// Connect to MongoDB first; only start listening once the DB is available.
// This avoids “server started but DB is down” race conditions.
connectDB().then(() => {
    app.listen(port, () => {
        console.info(`[INFO:app.js] server is running on ${port}`)// Log a message in the console indicating the server is running
    })
}).catch((error) => {
    console.error('[ERROR: app.js]: Database connection failed', error);// Log an error message in the console for debugging purposes
    process.exit(1);//Exit with a failure code if connection failed
})