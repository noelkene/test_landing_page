
require('dotenv').config();
const { Resend } = require('resend');

// Key provided by user in previous turn
const resend = new Resend('re_H4P4hBsT_J98o5Ygki7xEG8rXHtvkqKGk');

(async function () {
    try {
        const data = await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: 'noel.kenehan@gmail.com',
            subject: 'ClipStream Test: System Functional',
            html: '<strong>Success!</strong> The ClipStream backend can now send emails.'
        });

        console.log('Email sent successfully:', data);
    } catch (error) {
        console.error('Email failed:', error);
    }
})();
