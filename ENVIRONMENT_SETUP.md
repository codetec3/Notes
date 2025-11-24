# Environment Variables Setup

This guide explains how to set up environment variables for the Notes App.

## Backend Environment Variables

Create a `.env` file in the `backend/` directory with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/notesapp

# For MongoDB Atlas (Cloud):
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/notesapp?retryWrites=true&w=majority

# JWT Configuration
# IMPORTANT: Generate a strong secret key for production!
# You can generate one using: openssl rand -base64 32
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
```

### Generating a Strong JWT Secret

**Using OpenSSL (recommended):**
```bash
openssl rand -base64 32
```

**Using Node.js:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

**Using Online Generator:**
- Visit: https://randomkeygen.com/
- Use a "CodeIgniter Encryption Keys" or generate a 256-bit key

### MongoDB Setup

**Option 1: Local MongoDB**
1. Install MongoDB on your system
2. Start MongoDB service
3. Use: `mongodb://localhost:27017/notesapp`

**Option 2: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get connection string and use it as `MONGODB_URI`

## Frontend Environment Variables

Create a `.env` file in the `frontend/` directory with the following variables:

```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api
```

### Production Frontend Environment

For production, update the API URL:

```env
REACT_APP_API_URL=https://api.yourdomain.com/api
```

## Quick Setup Script

### Windows (PowerShell)

**Backend:**
```powershell
cd backend
@"
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/notesapp
JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('base64'))")
JWT_EXPIRE=7d
"@ | Out-File -FilePath .env -Encoding utf8
```

**Frontend:**
```powershell
cd frontend
@"
REACT_APP_API_URL=http://localhost:5000/api
"@ | Out-File -FilePath .env -Encoding utf8
```

### macOS/Linux (Bash)

**Backend:**
```bash
cd backend
cat > .env << EOF
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/notesapp
JWT_SECRET=$(openssl rand -base64 32)
JWT_EXPIRE=7d
EOF
```

**Frontend:**
```bash
cd frontend
cat > .env << EOF
REACT_APP_API_URL=http://localhost:5000/api
EOF
```

## Verification

After setting up environment variables, verify they are loaded correctly:

### Backend Verification

```bash
cd backend
node -e "require('dotenv').config(); console.log('JWT_SECRET:', process.env.JWT_SECRET ? 'Set' : 'Missing'); console.log('MONGODB_URI:', process.env.MONGODB_URI ? 'Set' : 'Missing');"
```

### Frontend Verification

```bash
cd frontend
node -e "require('dotenv').config(); console.log('REACT_APP_API_URL:', process.env.REACT_APP_API_URL || 'Missing');"
```

## Security Notes

1. **Never commit `.env` files** to version control
2. **Use different secrets** for development and production
3. **Rotate JWT secrets** periodically in production
4. **Use strong secrets** (minimum 256 bits for JWT_SECRET)
5. **Restrict MongoDB access** by IP whitelisting in production
6. **Use MongoDB authentication** with strong passwords

## Troubleshooting

### "JWT_SECRET is not set" Error

- Ensure `.env` file exists in `backend/` directory
- Check that `JWT_SECRET` is defined in the file
- Restart the server after creating/updating `.env`

### MongoDB Connection Failed

- Verify MongoDB is running: `mongosh` or `mongo`
- Check `MONGODB_URI` format is correct
- For MongoDB Atlas: verify IP whitelist and credentials
- Check network connectivity

### Frontend Can't Connect to API

- Verify `REACT_APP_API_URL` is set correctly
- Ensure backend server is running
- Check CORS configuration in backend
- Verify no firewall blocking the connection

## Production Environment Variables

For production deployment, set environment variables through your hosting platform:

### Heroku
```bash
heroku config:set JWT_SECRET=your_secret
heroku config:set MONGODB_URI=your_mongodb_uri
```

### AWS (Elastic Beanstalk)
- Use AWS Console → Configuration → Software → Environment Properties

### Docker
```dockerfile
ENV JWT_SECRET=your_secret
ENV MONGODB_URI=your_mongodb_uri
```

### Kubernetes
```yaml
env:
  - name: JWT_SECRET
    valueFrom:
      secretKeyRef:
        name: app-secrets
        key: jwt-secret
```


