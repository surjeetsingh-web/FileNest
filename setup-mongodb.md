# FileNest - MongoDB + Node.js + React setup

## Requirements
- Node.js 18+ (20+ recommended)
- MongoDB Community Server running locally

## 1. Install MongoDB on Windows
Download MongoDB Community Server from the official MongoDB website and install it as a Windows Service. MongoDB Compass is optional but useful.

## 2. Install project dependencies
From this folder:

```powershell
npm install
```

## 3. Environment
Create `server/.env` from `server/.env.example`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/filenest
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
PORT=3001
CLIENT_URL=http://localhost:3000,http://localhost:5173
UPLOAD_DIR=./uploads
```

Create the frontend `.env` from `.env.example`:

```env
REACT_APP_API_URL=http://localhost:3001/api
```

## 4. Seed admin
```powershell
npm run db:seed
```

Admin:
- Email: admin@filenest.local
- Password: Admin@12345

## 5. Start both React and Node API
```powershell
npm run dev:all
```

Frontend: http://localhost:3000 (or the React development server port shown in the terminal)
API: http://localhost:3001

## Postman
API base URL:
`http://localhost:3001/api`

Register:
`POST /auth/register`
JSON: `{ "name": "Test User", "email": "test@example.com", "password": "Password123" }`

Login:
`POST /auth/login`
JSON: `{ "email": "test@example.com", "password": "Password123" }`

For protected requests, add:
`Authorization: Bearer <token>`

Upload:
`POST /files/upload` as `form-data`, key `files`, type File.
