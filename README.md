# Notes App - Full Stack Application

A full-stack notes management application with user authentication, built with Node.js, Express, MongoDB, React, and Bootstrap.

## Features

- **User Authentication**: Secure registration and login with JWT tokens
- **User Profiles**: Manage your profile with bio and avatar
- **Notes CRUD**: Create, read, update, and delete notes
- **Note Features**: 
  - Search functionality
  - Tags support
  - Pin notes
  - Pagination
- **Validation**: Client-side and server-side validation
- **Error Handling**: Comprehensive error handling throughout the application

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (JSON Web Tokens)
- bcryptjs (Password hashing)
- express-validator (Input validation)
- CORS

### Frontend
- React 18
- React Router DOM
- Bootstrap 5
- Axios (HTTP client)
- Context API (State management)

## Project Structure

```
project/
├── backend/
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── models/
│   │   ├── User.js          # User model
│   │   └── Note.js          # Note model
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   ├── users.js         # User profile routes
│   │   └── notes.js         # Notes CRUD routes
│   ├── utils/
│   │   └── generateToken.js # JWT token generator
│   ├── server.js            # Express server setup
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── PrivateRoute.js
│   │   │   ├── NoteForm.js
│   │   │   └── NoteCard.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   └── Profile.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── API_DOCUMENTATION.md      # API documentation with curl examples
├── PRODUCTION_SCALING.md     # Production scaling guide
└── README.md                 # This file
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd project
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/notesapp
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

**Important**: Replace `your_super_secret_jwt_key_here` with a strong, random secret key.

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start MongoDB

Make sure MongoDB is running on your system:

**Windows:**
```bash
# If MongoDB is installed as a service, it should start automatically
# Or start it manually:
net start MongoDB
```

**macOS/Linux:**
```bash
# Using Homebrew (macOS)
brew services start mongodb-community

# Or using systemd (Linux)
sudo systemctl start mongod
```

**MongoDB Atlas (Cloud):**
- Use your MongoDB Atlas connection string in the `MONGODB_URI` environment variable

## Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The frontend will start on `http://localhost:3000` and automatically open in your browser.

### Production Mode

**Build Frontend:**
```bash
cd frontend
npm run build
```

**Start Backend (Production):**
```bash
cd backend
NODE_ENV=production npm start
```

## Usage

1. **Register**: Create a new account at `/register`
2. **Login**: Login with your credentials at `/login`
3. **Dashboard**: View and manage your notes at `/dashboard`
4. **Profile**: Update your profile at `/profile`

## API Endpoints

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete API documentation with curl examples.

### Quick Reference

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/notes` - Get all notes (with pagination, search, filters)
- `GET /api/notes/:id` - Get single note
- `POST /api/notes` - Create note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note

## Testing the API

### Using cURL

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed curl examples.

### Using Postman

1. Import the API collection (instructions in API_DOCUMENTATION.md)
2. Set the `baseUrl` variable
3. Register/Login to get a token
4. The token will be automatically saved and used for protected routes

## Validation Rules

### User Registration/Login
- **Name**: 2-50 characters
- **Email**: Valid email format
- **Password**: Minimum 6 characters

### Notes
- **Title**: Required, max 200 characters
- **Content**: Required, max 5000 characters
- **Tags**: Array of strings, max 30 characters each, max 10 tags

### Profile
- **Name**: 2-50 characters
- **Bio**: Max 500 characters
- **Avatar**: Valid URL format

## Error Handling

The application includes comprehensive error handling:
- Validation errors return 400 with detailed error messages
- Authentication errors return 401
- Not found errors return 404
- Server errors return 500
- All errors follow a consistent response format

## Security Features

- Passwords are hashed using bcryptjs
- JWT tokens for authentication
- Protected routes require valid JWT token
- Input validation on both client and server
- CORS enabled for frontend-backend communication
- Password field excluded from user queries by default

## Production Deployment

See [PRODUCTION_SCALING.md](./PRODUCTION_SCALING.md) for detailed production deployment and scaling guidelines.

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check the `MONGODB_URI` in `.env` file
- Verify network connectivity for MongoDB Atlas

### Port Already in Use
- Change the `PORT` in backend `.env` file
- Update `REACT_APP_API_URL` in frontend `.env` file accordingly

### CORS Errors
- Ensure backend CORS is configured correctly
- Check that frontend URL matches the allowed origin

### JWT Token Issues
- Verify `JWT_SECRET` is set in backend `.env`
- Check token expiration settings

## License

ISC

## Support

For issues or questions, please refer to the documentation files or create an issue in the repository.


