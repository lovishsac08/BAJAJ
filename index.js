const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const apiRoutes = require('./src/routes/apiRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security Middleware
app.use(helmet());
app.use(cors());

// Body Parsing Middleware
app.use(express.json());

// Routes
app.use('/', apiRoutes);

// 404 Handler
app.use((req, res, next) => {
    res.status(404).json({
        is_success: false,
        official_email: process.env.OFFICIAL_EMAIL || "lovish0560.be23@chitkara.edu.in",
        error: "Endpoint not found"
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        is_success: false,
        official_email: process.env.OFFICIAL_EMAIL || "lovish0560.be23@chitkara.edu.in",
        error: "Internal Server Error"
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app; // Export for testing/Vercel
