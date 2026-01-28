# HTML Email Template with Backend

A professional, Outlook-compatible HTML email template with Node.js backend for sending emails.

## Features

✅ **Responsive Email Template**
- Outlook-safe table-based layout
- Mobile-friendly design
- Modern gradient header
- Professional typography
- Clean footer with social links

✅ **Backend API**
- Express.js server
- Nodemailer integration for sending emails
- Single and bulk email sending
- Email template management
- Health checks and monitoring

## Project Structure

```
.
├── email-demo.html          # Professional HTML email template
├── server.js                # Express backend server
├── package.json             # Dependencies
├── .env.example             # Environment variables template
├── README.md                # This file
└── public/                  # Static files (optional)
```

## Installation

### 1. Clone the Repository
```bash
git clone https://github.com/abhishekarora15/HTML-email.git
cd HTML-email
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
```bash
# Copy the example file
copy .env.example .env

# Edit .env with your SMTP credentials
# For Gmail: Use App Passwords (not regular password)
# For Other providers: Use your SMTP credentials
```

## Configuration

### Gmail Setup (Recommended for Testing)

1. Enable 2-Factor Authentication on your Google Account
2. Generate an App Password:
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Copy the generated password
3. Add to `.env`:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your-email@gmail.com
   SMTP_PASSWORD=your-app-password
   SENDER_EMAIL=your-email@gmail.com
   ```

### Other Email Providers

**Outlook/Office 365:**
```
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@outlook.com
SMTP_PASSWORD=your-password
```

**SendGrid:**
```
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASSWORD=your-sendgrid-api-key
```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

Server will start on `http://localhost:3000`

## API Endpoints

### 1. Health Check
```bash
GET /api/health
```
Returns server status and timestamp.

### 2. Get Email Template
```bash
GET /api/email/template
```
Returns the HTML email template as JSON.

### 3. Preview Email
```bash
GET /api/email/preview
```
View the email template in browser.

### 4. Send Single Email
```bash
POST /api/email/send
Content-Type: application/json

{
  "recipientEmail": "user@example.com",
  "recipientName": "John Doe",
  "subject": "Welcome to Our Service"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Email sent successfully",
  "messageId": "..."
}
```

### 5. Send Bulk Emails
```bash
POST /api/email/send-bulk
Content-Type: application/json

{
  "recipients": [
    {
      "email": "user1@example.com",
      "name": "John Doe"
    },
    {
      "email": "user2@example.com",
      "name": "Jane Smith"
    }
  ],
  "subject": "Welcome to Our Service"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Bulk email operation completed",
  "totalRequested": 2,
  "sent": 2,
  "failed": 0,
  "results": {
    "sent": [...],
    "failed": [...]
  }
}
```

## Testing with cURL

### Health Check
```bash
curl http://localhost:3000/api/health
```

### Send Email
```bash
curl -X POST http://localhost:3000/api/email/send \
  -H "Content-Type: application/json" \
  -d '{
    "recipientEmail": "your-email@example.com",
    "recipientName": "Your Name",
    "subject": "Test Email"
  }'
```

### Bulk Send
```bash
curl -X POST http://localhost:3000/api/email/send-bulk \
  -H "Content-Type: application/json" \
  -d '{
    "recipients": [
      {"email": "user1@example.com", "name": "User 1"},
      {"email": "user2@example.com", "name": "User 2"}
    ],
    "subject": "Bulk Test Email"
  }'
```

## Email Template Customization

Edit `email-demo.html` to customize:
- Company name and branding
- Colors and gradients
- Content and messaging
- CTA button URL and text
- Footer information
- Social media links

## Troubleshooting

### "Email service error"
- Check SMTP credentials in `.env`
- Verify port number (587 for TLS, 465 for SSL)
- For Gmail, ensure App Password is used, not regular password

### "Failed to send email"
- Verify recipient email address is valid
- Check sender email in `.env`
- Review nodemailer error message in console

### "ECONNREFUSED"
- Check SMTP host and port
- Ensure no firewall blocking SMTP port
- Try different port (587 vs 465)

## Best Practices

1. **Security:** Never commit `.env` file to version control
2. **Rate Limiting:** Consider adding rate limiting for production
3. **Queue System:** For high-volume emails, use a queue system (Bull, RabbitMQ)
4. **Monitoring:** Log all email sends for auditing
5. **Templates:** Use template engines for dynamic content
6. **Validation:** Validate email addresses before sending

## Dependencies

- **express** - Web framework
- **nodemailer** - Email sending
- **dotenv** - Environment variable management
- **nodemon** - Development server (dev dependency)

## License

MIT

## Support

For issues or questions:
1. Check troubleshooting section
2. Review SMTP provider documentation
3. Open an issue on GitHub

---

Made with ❤️ for professional email delivery
# email-html
# email-html
# email-html
# email.html
