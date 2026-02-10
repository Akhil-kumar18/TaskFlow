# TaskFlow - Task Management Dashboard

A modern, full-stack task management application with authentication, built with React and FastAPI.

![TaskFlow](https://img.shields.io/badge/Status-Production%20Ready-success)
![React](https://img.shields.io/badge/React-19.2.0-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109.0-green)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-12%2B-blue)

## 🚀 Features

### Authentication System
- ✅ User registration with email validation
- ✅ Secure login with JWT tokens
- ✅ Password hashing with bcrypt
- ✅ Protected routes and API endpoints
- ✅ Automatic token refresh

### Task Management
- ✅ Create, read, update, delete tasks
- ✅ Task status tracking (Pending/Completed)
- ✅ Real-time search functionality
- ✅ Filter tasks by status
- ✅ Task statistics dashboard
- ✅ Responsive task table

### User Profile
- ✅ View profile information
- ✅ Edit name and email
- ✅ Profile validation
- ✅ Avatar display

### Modern UI/UX
- ✅ Bootstrap 5 design system
- ✅ Responsive layout (mobile-friendly)
- ✅ Smooth animations and transitions
- ✅ Professional color scheme
- ✅ Collapsible sidebar
- ✅ Loading states and error handling

## 🛠️ Tech Stack

### Frontend
- **React 19.2** - UI library
- **React Router 7** - Client-side routing
- **Bootstrap 5** - CSS framework
- **Axios** - HTTP client
- **Vite** - Build tool

### Backend
- **FastAPI** - Python web framework
- **SQLAlchemy** - ORM
- **PostgreSQL** - Database
- **JWT** - Authentication
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

## 📋 Prerequisites

- **Node.js** 16+ and npm
- **Python** 3.8+
- **PostgreSQL** 12+

## 🔧 Installation

### 1. Clone Repository

```bash
cd TaskFlow
```

### 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Setup PostgreSQL database
# Create database named 'taskflow'
psql -U postgres
CREATE DATABASE taskflow;
\q

# Create .env file
# Copy .env.example to .env and update credentials
DATABASE_URL=postgresql://postgres:your_password@localhost/taskflow
SECRET_KEY=your-super-secret-key-min-32-characters

# Run backend server
python -m uvicorn main:app --reload
```

Backend will run on http://localhost:8000

### 3. Frontend Setup

```bash
# Open new terminal
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend will run on http://localhost:5173

## 🎯 Usage

1. **Sign Up**: Create a new account at http://localhost:5173/signup
2. **Login**: Sign in with your credentials
3. **Dashboard**: View task statistics
4. **Tasks**: Create, edit, and manage tasks
5. **Profile**: Update your profile information

## 📁 Project Structure

```
TaskFlow/
├── backend/
│   ├── models/              # Database models
│   ├── schemas/             # Pydantic schemas
│   ├── routes/              # API endpoints
│   ├── middleware/          # Auth middleware
│   ├── utils/               # Helper functions
│   ├── main.py              # FastAPI app
│   ├── database.py          # DB configuration
│   └── requirements.txt     # Python dependencies
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── layouts/         # Layout components
│   │   ├── context/         # React context
│   │   ├── services/        # API services
│   │   ├── App.jsx          # Main app component
│   │   └── main.jsx         # Entry point
│   ├── public/              # Static assets
│   └── package.json         # Node dependencies
│
└── README.md
```

## 🔐 Environment Variables

### Backend (.env)
```env
DATABASE_URL=postgresql://user:password@localhost/taskflow
SECRET_KEY=your-secret-key-minimum-32-characters
```

### Frontend
No environment variables needed for development. API base URL is configured in `src/services/api.js`.

## 🧪 Testing

### Backend API Testing

1. Start backend server
2. Visit http://localhost:8000/docs
3. Use Swagger UI to test endpoints
4. Authorize with JWT token after login

### Frontend Testing

1. Start both backend and frontend servers
2. Navigate to http://localhost:5173
3. Test user flows:
   - Registration
   - Login/Logout
   - Task CRUD operations
   - Profile updates
   - Search and filters

## 📱 Responsive Design

TaskFlow is fully responsive and works on:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1920px+)

## 🎨 UI Components

### Reusable Components
- **Navbar**: Top navigation with user menu
- **Sidebar**: Collapsible navigation menu
- **StatsCard**: Dashboard statistics display
- **TaskTable**: Task list with actions
- **TaskModal**: Add/Edit task form
- **ProtectedRoute**: Route authentication wrapper

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- HTTP-only token storage
- Protected API endpoints
- Input validation (client + server)
- SQL injection prevention (SQLAlchemy ORM)
- XSS protection
- CORS configuration

## 🚀 Deployment

### Backend Deployment (Example: Heroku)

```bash
# Add Procfile
web: uvicorn main:app --host 0.0.0.0 --port $PORT

# Add runtime.txt
python-3.11.0

# Deploy
heroku create taskflow-api
heroku addons:create heroku-postgresql:hobby-dev
git push heroku main
```

### Frontend Deployment (Example: Vercel)

```bash
npm run build
vercel --prod
```

Update API base URL in production build.

## 📝 API Documentation

Full API documentation available at:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## 🤝 Contributing

This is an internship assignment project. Contributions are welcome for learning purposes.

## 📄 License

MIT License - feel free to use this project for learning and portfolio purposes.

## 👨‍💻 Author

Built as a full-stack internship assignment demonstrating:
- Modern web development practices
- RESTful API design
- Authentication & authorization
- Database design
- Responsive UI/UX
- Production-ready code structure

## 🙏 Acknowledgments

- Bootstrap for the UI framework
- FastAPI for excellent documentation
- React community for best practices

---

**Note**: This is a production-ready application suitable for internship assignment submission and portfolio demonstration.
