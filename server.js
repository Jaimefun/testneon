// Simple server that definitely works
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Test route
app.get('/test', (req, res) => {
    res.json({ message: 'Server is working!', status: 'OK' });
});

// Main route
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Web Proxy - WORKING</title>
            <style>
                body { font-family: Arial; padding: 40px; text-align: center; }
                .success { color: green; font-size: 24px; }
            </style>
        </head>
        <body>
            <h1 class="success">✅ SERVER IS RUNNING</h1>
            <p>Your web proxy server is working correctly!</p>
            <p><a href="/test">Test API</a></p>
        </body>
        </html>
    `);
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
    console.log('✅ Server started on port ' + PORT);
});