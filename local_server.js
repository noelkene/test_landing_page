
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const { Resend } = require('resend');
require('dotenv').config();

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '.')));

// Initialize Resend (User provided key in previous steps, let's inject it or use env)
// For this test, I'll use the key I successfully tested with earlier if I can find it, 
// OR I will rely on the env if I saved it. 
// Actually, I wrote a test_email.js with the key hardcoded. I will use that for this temporary server.
const resend = new Resend('re_H4P4hBsT_J98o5Ygki7xEG8rXHtvkqKGk');

// API Route
app.post('/api/waitlist', async (req, res) => {
    console.log('API Hit: /api/waitlist');
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ error: 'Email required' });
    }

    try {
        // Send actual email using the working key
        await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: 'noel.kenehan@gmail.com', // Hardcoded for safety/demo
            subject: 'ClipStream Waitlist Test (Localhost)',
            html: `<p>New signup from localhost: <strong>${email}</strong></p>`
        });

        console.log(`Email sent for ${email}`);
        return res.json({ message: 'Success' });
    } catch (e) {
        console.error('Email error:', e);
        return res.status(500).json({ error: e.message });
    }
});

app.listen(port, () => {
    console.log(`Test server running at http://localhost:${port}`);
});
