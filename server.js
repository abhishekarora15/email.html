const express = require('express');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Email transporter configuration
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD
    }
});

// Verify transporter connection
transporter.verify((error, success) => {
    if (error) {
        console.log('Email service error:', error);
    } else {
        console.log('✓ Email service is ready');
    }
});

// Routes

// 1. Get email template
app.get('/api/email/template', (req, res) => {
    try {
        const templatePath = path.join(__dirname, 'email-demo.html');
        const template = fs.readFileSync(templatePath, 'utf8');
        res.json({
            success: true,
            template: template
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Failed to load email template'
        });
    }
});

// 2. Send email
app.post('/api/email/send', async (req, res) => {
    try {
        const { recipientEmail, recipientName, subject } = req.body;

        // Validate input
        if (!recipientEmail || !subject) {
            return res.status(400).json({
                success: false,
                error: 'recipientEmail and subject are required'
            });
        }

        // Read email template
        const templatePath = path.join(__dirname, 'email-demo.html');
        let emailHTML = fs.readFileSync(templatePath, 'utf8');

        // Replace placeholders if needed
        if (recipientName) {
            emailHTML = emailHTML.replace('Hi there,', `Hi ${recipientName},`);
        }

        // Email options
        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: recipientEmail,
            subject: subject,
            html: emailHTML,
            replyTo: process.env.REPLY_TO_EMAIL || process.env.SENDER_EMAIL
        };

        // Send email
        const info = await transporter.sendMail(mailOptions);

        res.json({
            success: true,
            message: 'Email sent successfully',
            messageId: info.messageId
        });

    } catch (error) {
        console.error('Email sending error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to send email',
            details: error.message
        });
    }
});

// 3. Send bulk emails
app.post('/api/email/send-bulk', async (req, res) => {
    try {
        const { recipients, subject } = req.body;

        // Validate input
        if (!recipients || !Array.isArray(recipients) || recipients.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'recipients array is required and must contain at least one email'
            });
        }

        if (!subject) {
            return res.status(400).json({
                success: false,
                error: 'subject is required'
            });
        }

        // Read email template
        const templatePath = path.join(__dirname, 'email-demo.html');
        const baseTemplate = fs.readFileSync(templatePath, 'utf8');

        // Send emails
        const results = {
            sent: [],
            failed: []
        };

        for (const recipient of recipients) {
            try {
                let emailHTML = baseTemplate;

                // Personalize email
                if (recipient.name) {
                    emailHTML = emailHTML.replace('Hi there,', `Hi ${recipient.name},`);
                }

                const mailOptions = {
                    from: process.env.SENDER_EMAIL,
                    to: recipient.email,
                    subject: subject,
                    html: emailHTML,
                    replyTo: process.env.REPLY_TO_EMAIL || process.env.SENDER_EMAIL
                };

                const info = await transporter.sendMail(mailOptions);
                results.sent.push({
                    email: recipient.email,
                    messageId: info.messageId
                });

            } catch (error) {
                results.failed.push({
                    email: recipient.email,
                    error: error.message
                });
            }
        }

        res.json({
            success: true,
            message: 'Bulk email operation completed',
            totalRequested: recipients.length,
            sent: results.sent.length,
            failed: results.failed.length,
            results: results
        });

    } catch (error) {
        console.error('Bulk email error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to process bulk email',
            details: error.message
        });
    }
});

// 4. Preview email
app.get('/api/email/preview', (req, res) => {
    res.sendFile(path.join(__dirname, 'email-demo.html'));
});

// 5. Health check
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'Email service is running',
        timestamp: new Date().toISOString()
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint not found'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
        success: false,
        error: 'Internal server error',
        details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
    ╔═══════════════════════════════════════╗
    ║   Email Service Started Successfully  ║
    ║   Server running on port ${PORT}      ║
    ╚═══════════════════════════════════════╝
    
    Available Endpoints:
    
    GET  /api/health
    GET  /api/email/template
    GET  /api/email/preview
    POST /api/email/send
    POST /api/email/send-bulk
    
    `);
});

module.exports = app;
