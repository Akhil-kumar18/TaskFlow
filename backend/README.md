# TaskFlow Backend

FastAPI-based backend for TaskFlow task management application with JWT authentication and PostgreSQL database.

## Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt password encryption
- **PostgreSQL Database**: Robust data persistence with SQLAlchemy ORM
- **RESTful API**: Clean, well-documented API endpoints
- **CORS Support**: Configured for frontend integration
- **Modular Architecture**: Organized routes, models, schemas, and middleware

## Tech Stack

- **FastAPI**: Modern, fast web framework
- **SQLAlchemy**: SQL toolkit and ORM
- **PostgreSQL**: Relational database
- **Pydantic**: Data validation
- **python-jose**: JWT token handling
- **passlib**: Password hashing

## Prerequisites

- Python 3.8+
- PostgreSQL 12+
- pip (Python package manager)

## Installation

### 1. Install PostgreSQL

**Windows:**
- Download from [postgresql.org](https://www.postgresql.org/download/windows/)
- Run installer and follow setup wizard
- Remember the password you set for the `postgres` user

**macOS:**
```bash
brew install postgresql
brew services start postgresql
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### 2. Create Database

```bash
# Access PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE taskflow;

# Exit
\q
```

### 3. Setup Python Environment

```bash
# Navigate to backend directory
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file in the backend directory:

```env
DATABASE_URL=postgresql://postgres:your_password@localhost/taskflow
SECRET_KEY=your-super-secret-key-change-this-in-production-min-32-chars
```

**Important**: Replace `your_password` with your PostgreSQL password.

## Running the Server

```bash
# Make sure you're in the backend directory
cd backend

# Run the development server
python -m uvicorn main:app --reload
```

The API will be available at:
- **API**: http://localhost:8000
- **Interactive Docs (Swagger)**: http://localhost:8000/docs
- **Alternative Docs (ReDoc)**: http://localhost:8000/redoc

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Tasks (Protected)

- `GET /api/tasks` - Get all tasks (with filters)
- `POST /api/tasks` - Create new task
- `GET /api/tasks/stats` - Get task statistics
- `GET /api/tasks/{id}` - Get specific task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task

### Profile (Protected)

- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile

## Project Structure

```
backend/
├── models/           # Database models
│   ├── user.py
│   └── task.py
├── schemas/          # Pydantic schemas
│   ├── user.py
│   └── task.py
├── routes/           # API routes
│   ├── auth.py
│   ├── tasks.py
│   └── profile.py
├── middleware/       # Custom middleware
│   └── auth.py
├── utils/            # Utility functions
│   └── security.py
├── config.py         # Configuration
├── database.py       # Database setup
├── main.py           # Application entry point
└── requirements.txt  # Dependencies
```

## Database Models

### User
- id (Primary Key)
- name
- email (Unique)
- hashed_password
- created_at

### Task
- id (Primary Key)
- title
- description
- status (pending/completed)
- created_at
- user_id (Foreign Key)

## Development

### Testing API with Swagger UI

1. Start the server
2. Navigate to http://localhost:8000/docs
3. Test signup/login endpoints
4. Copy the JWT token from login response
5. Click "Authorize" button and paste token
6. Test protected endpoints

### Database Migrations

The application automatically creates tables on startup. For production, consider using Alembic for migrations.

## Security Notes

- Change `SECRET_KEY` in production
- Use strong passwords for PostgreSQL
- Never commit `.env` file to version control
- JWT tokens expire after 30 days (configurable)

## Troubleshooting

**Database Connection Error:**
- Verify PostgreSQL is running
- Check DATABASE_URL in `.env`
- Ensure database `taskflow` exists

**Import Errors:**
- Activate virtual environment
- Run `pip install -r requirements.txt`

**Port Already in Use:**
- Change port: `uvicorn main:app --port 8001`

## License

MIT
