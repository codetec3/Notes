# Email Template for Log Submission

Use this template when submitting logs or reporting issues to support.

---

**Subject:** Notes App - [Issue Type] - [Brief Description]

**Body:**

```
Hello,

I am reporting an issue with the Notes App application. Please find the details below:

## Issue Summary
[Brief description of the issue - e.g., "User registration failing", "Notes not loading", "500 error on login"]

## Environment
- **Environment**: [Development / Staging / Production]
- **Date/Time**: [Date and time when issue occurred]
- **User Account**: [Email address if applicable, or "N/A" if login issue]
- **Browser**: [Browser name and version, e.g., Chrome 120.0]
- **Operating System**: [OS name and version]

## Steps to Reproduce
1. [Step 1]
2. [Step 2]
3. [Step 3]
...

## Expected Behavior
[What should have happened]

## Actual Behavior
[What actually happened]

## Error Messages
[Copy any error messages displayed to the user]

## Backend Logs
[Attach backend logs if available - see instructions below]

## Frontend Console Logs
[Attach browser console logs if available - see instructions below]

## Additional Information
[Any other relevant information, screenshots, etc.]

## Log Files Attached
- [ ] Backend server logs
- [ ] Frontend console logs
- [ ] Network request logs
- [ ] Database logs (if applicable)
- [ ] Screenshots/videos

Thank you for your assistance.

Best regards,
[Your Name]
```

---

## How to Collect Logs

### Backend Logs

**If using PM2:**
```bash
pm2 logs > backend-logs.txt
```

**If running directly:**
```bash
# Redirect console output to file when starting
node server.js > backend-logs.txt 2>&1
```

**If using Docker:**
```bash
docker logs <container-name> > backend-logs.txt
```

### Frontend Console Logs

1. Open browser Developer Tools (F12)
2. Go to Console tab
3. Right-click in console → "Save as..." or copy all logs
4. Save as `frontend-console-logs.txt`

### Network Request Logs

1. Open browser Developer Tools (F12)
2. Go to Network tab
3. Reproduce the issue
4. Right-click on the network requests → "Save all as HAR"
5. Attach the HAR file

### API Request/Response Logs

**Using cURL with verbose output:**
```bash
curl -v -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}' \
  > api-request-log.txt 2>&1
```

### Database Logs

**MongoDB Logs Location:**
- **Windows**: `C:\Program Files\MongoDB\Server\<version>\log\mongod.log`
- **macOS**: `/usr/local/var/log/mongodb/mongo.log`
- **Linux**: `/var/log/mongodb/mongod.log`

**MongoDB Atlas:**
- Go to MongoDB Atlas dashboard
- Navigate to your cluster
- Click "Metrics" tab for performance metrics
- Export logs if available

---

## Log Sanitization Checklist

Before submitting logs, ensure you've removed:

- [ ] Passwords
- [ ] JWT tokens (replace with `[TOKEN_REDACTED]`)
- [ ] API keys
- [ ] Database connection strings
- [ ] Personal identifiable information (PII)
- [ ] Credit card numbers
- [ ] Social security numbers
- [ ] Other sensitive data

**Example sanitization:**
```
Before: Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1...
After:  Authorization: Bearer [TOKEN_REDACTED]
```

---

## Quick Issue Reporting Template

For quick issues, use this shorter template:

```
Subject: Notes App Issue - [Brief Description]

Issue: [One-line description]
Environment: [Dev/Prod]
Time: [When it occurred]
Steps: [1-2-3 quick steps]
Error: [Error message if any]

Logs attached: [Yes/No]
```

---

## Example Email

```
Subject: Notes App - Production Error - 500 Error on Note Creation

Hello,

I am reporting an issue with the Notes App application.

## Issue Summary
Users are unable to create new notes. The application returns a 500 Internal Server Error when attempting to create a note.

## Environment
- Environment: Production
- Date/Time: January 15, 2024, 14:30 UTC
- User Account: user@example.com
- Browser: Chrome 120.0.6099.109
- Operating System: Windows 11

## Steps to Reproduce
1. Login to the application
2. Navigate to Dashboard
3. Click "Create Note"
4. Fill in title and content
5. Click "Create" button
6. Error occurs

## Expected Behavior
Note should be created successfully and appear in the dashboard.

## Actual Behavior
Error message displayed: "Server error" and note is not created.

## Error Messages
Frontend: "Server error"
Backend: See attached logs

## Backend Logs
[Attached: backend-error-log-2024-01-15.txt]

## Frontend Console Logs
[Attached: frontend-console-log-2024-01-15.txt]

## Network Request Logs
[Attached: network-requests.har]

## Additional Information
This issue started occurring after the latest deployment at 14:00 UTC. 
The error appears to be consistent for all users attempting to create notes.

Thank you for your assistance.

Best regards,
John Doe
```

---

## Tips for Effective Log Submission

1. **Include timestamps**: Always include when the issue occurred
2. **Be specific**: Include exact error messages, not just "it doesn't work"
3. **Include context**: Mention what you were doing when the issue occurred
4. **Attach relevant files**: Logs, screenshots, HAR files
5. **Test in different browsers**: If it's a frontend issue
6. **Check recent changes**: Mention if you recently updated code or dependencies
7. **Include environment details**: Node version, MongoDB version, etc.

---

## Contact Information

For urgent production issues:
- **Email**: support@yourdomain.com
- **Emergency**: [Phone number or on-call contact]

For non-urgent issues:
- **Email**: support@yourdomain.com
- **Response Time**: Within 24-48 hours


