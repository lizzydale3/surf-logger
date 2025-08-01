# 🌊 Surf Logger (MERN Stack)

A minimal full-stack MERN app for user authentication and surf session logging.

## 🚀 Features
- JWT authentication (register/login)
- Protected routes with verifyToken middleware
- CRUD for surf logs (add/view/edit/delete)
- MongoDB Atlas for database
- React frontend with React-Bootstrap for quick styling

## 🛠 Tech Stack
- Frontend: React (Vite), React-Bootstrap, Axios
- Backend: Node, Express, MongoDB, Mongoose
- Auth: JWT, bcrypt
- Extras: Helmet (security), Morgan (logging), Joi (validation)

## 📦 Installation

### Backend
cd server
npm install

1. Create a .env file inside /server:
MONGO_URI=your_mongo_atlas_connection_string
JWT_SECRET=your_secret_key
PORT=5050

2. Run the server:
npm run dev

You should see:
MongoDB connected
Server running on port 5050

### Frontend
cd client
npm install
npm run dev

Vite will tell you the local URL (usually http://localhost:5173).

## API Endpoints
All endpoints live under /api.

Auth Routes:
- POST /auth/register → Register new user
- POST /auth/login → Login, get JWT
- GET /auth/profile → View current user (requires Bearer token)

Surf Log Routes (all require token):
- POST /logs → Add a surf log
- GET /logs → View all logs for logged-in user
- PUT /logs/:logId → Update a specific log
- DELETE /logs/:logId → Delete a log

## Testing with Postman

1. Register
POST → http://localhost:5050/api/auth/register
Body:
{ "username": "testuser", "email": "test@surf.com", "password": "123456" }
Returns { id, token }

2. Login
POST → http://localhost:5050/api/auth/login
Returns { id, token }

3. Profile
GET → http://localhost:5050/api/auth/profile
Add header: Authorization: Bearer <token>

4. Surf Logs
Use the token for all log routes:
POST /logs with { "date": "2025-08-01", "spot": "Pipeline", "notes": "Great waves" }
GET /logs
PUT /logs/:logId
DELETE /logs/:logId

## Project Structure
client/        React frontend
server/        Express backend
 ├── routes/   auth.js, logs.js
 ├── model/    User.js
 ├── middleware/ verifyToken.js


Once running:
- Backend → http://localhost:5050
- Frontend → http://localhost:5173

