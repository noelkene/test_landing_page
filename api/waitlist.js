
const { Resend } = require('resend');

// Initialize Resend with API key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ error: 'Email is required' });
    }

    try {
        // 1. Send Admin Notification
        // Replace 'onboarding@resend.dev' with your verified domain sender if you have one
        await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: 'your-email@example.com', // User needs to configure this via ENV or change it
            subject: 'New ClipStream Waitlist Signup',
            html: `<p>New user joined the waitlist: <strong>${email}</strong></p>`
        });

        // 2. Send User Confirmation
        await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: email,
            subject: 'Welcome to ClipStream Waitlist',
            html: `
        <h1>You're on the list!</h1>
        <p>Thanks for joining ClipStream. We are currently releasing access in batches.</p>
        <p>We'll notify you as soon as a spot opens up to access our network of 50+ accounts.</p>
        <br>
        <p>Best,<br>The ClipStream Team</p>
      `
        });

        // 3. Respond to Client
        return res.status(200).json({ message: 'Success' });

    } catch (error) {
        console.error('Email error:', error);
        return res.status(500).json({ error: 'Failed to join waitlist' });
    }
}
