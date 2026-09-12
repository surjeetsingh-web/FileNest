# FileNest — MERN File Storage

FileNest is a full-stack file storage application using only JavaScript, React, Tailwind CSS, Node.js, Express REST APIs and MongoDB.

## Stack
- React (Create React App)
- Tailwind CSS
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- bcrypt password hashing
- Multer multipart file uploads
- REST API

## Requirements
- Node.js 20+
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Postman is optional for API testing

## Local setup on Windows
1. Install Node.js 20+.
2. Install MongoDB Community Server and keep it running as a Windows service.
3. Extract the project and open the project folder in Cursor/VS Code.
4. Run `setup.bat`, or manually run `npm install` and `npm run db:seed`.
5. Run `start.bat` or `npm run dev:all`.
6. Open `http://localhost:3000`.

The API runs at `http://localhost:3001` and health check is `http://localhost:3001/api/health`.

## Environment
Copy `.env.example` to `.env` if setup did not create it.

For local MongoDB:
`MONGODB_URI=mongodb://127.0.0.1:27017/filenest`

For MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.

## Seed admin
Email: `admin@filenest.local`
Password: `Admin@12345`

## Features
- Landing page and responsive UI
- Registration and login
- JWT protected routes
- User profile and password update
- Development password reset flow
- Real multipart file upload
- Per-plan storage limits
- File list and search
- Download
- Delete from database and disk
- Share/unshare file links
- Live dashboard statistics
- Admin dashboard
- Admin user management and plan/role updates
- Admin user deletion with file cleanup
- System health page
- API validation and error responses
- CORS, Helmet and rate limiting
- MongoDB persistence
- Postman-ready REST APIs

## API endpoints
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/me`
- POST `/api/auth/forgot-password`
- POST `/api/auth/reset-password`
- PATCH `/api/users/me`
- GET `/api/files`
- POST `/api/files/upload`
- GET `/api/files/:id/download`
- PATCH `/api/files/:id/share`
- GET `/api/files/shared/:id`
- DELETE `/api/files/:id`
- GET `/api/dashboard`
- GET `/api/admin/stats`
- GET `/api/admin/users`
- PATCH `/api/admin/users/:id`
- DELETE `/api/admin/users/:id`
- GET `/api/health`

## Notes
Local uploads are stored in the `uploads` folder. For production or multi-server deployments, use object storage such as S3/R2/GCS, HTTPS, a strong JWT secret and a real email provider for password reset delivery.


## Local development note
Create a local `.env` from `.env.example` and set a strong `JWT_SECRET` before running the server. Never commit `.env` to GitHub.
