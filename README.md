# Elite Employment Hub – Backend API

## Project Overview

Elite Employment Hub is a backend REST API for an online recruitment platform. It connects candidates and recruiters through job management, resume uploads, and application tracking.

The platform provides secure authentication, role-based authorization, job management, resume storage, and application status management.

## Features

### Authentication and Authorization
- Candidate registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access for candidates and recruiters.

### Job Management
- Create, view, update, and delete jobs.
- View active job listings.
- Recruiters can manage only their own jobs.

### Resume Management
- Upload PDF, DOC, and DOCX resumes.
- Store resumes using Cloudinary.
- View and delete uploaded resumes.

### Application Management
- Candidates can apply for jobs using their resumes.
- View all submitted applications.
- View individual application details.
- Recruiters can view applicants for their jobs.
- Recruiters can update application statuses.

## Technology Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Multer
- Cloudinary
- Postman

## Project Structure

```text
elite-employment-hub/
│
├── config/
│   ├── db.js
│   └── cloudinary.js
│
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   ├── jobController.js
│   ├── resumeController.js
│   └── applicationController.js
│
├── middleware/
│   ├── authMiddleware.js
│   ├── roleMiddleware.js
│   └── uploadMiddleware.js
│
├── models/
│   ├── users.js
│   ├── Job.js
│   ├── Resume.js
│   └── Application.js
│
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── jobRoutes.js
│   ├── resumeRoutes.js
│   └── applicationRoutes.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd elite-employment-hub
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Never upload your actual `.env` file or credentials to GitHub.

### 4. Start the development server

```bash
npm run dev
```

Server URL:

```text
http://localhost:5000
```

## API Documentation

Base URL:

```text
http://localhost:5000
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register candidate |
| POST | `/api/auth/login` | Login user |

### User APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users/profile` | Get user profile |
| GET | `/api/users/candidate/dashboard` | Candidate dashboard |
| GET | `/api/users/recruiter/dashboard` | Recruiter dashboard |

### Job APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Get all jobs |
| GET | `/api/jobs/:id` | Get job details |
| POST | `/api/jobs` | Create job |
| GET | `/api/jobs/my-jobs` | Get recruiter's jobs |
| PUT | `/api/jobs/:id` | Update job |
| DELETE | `/api/jobs/:id` | Delete/deactivate job |

### Resume APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/resumes/upload` | Upload resume |
| GET | `/api/resumes/my-resumes` | Get candidate resumes |
| DELETE | `/api/resumes/:id` | Delete resume |

### Application APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications/:jobId` | Apply for a job |
| GET | `/api/applications/my-applications` | Get candidate applications |
| GET | `/api/applications/:id` | Get single application |
| GET | `/api/applications/job/:jobId` | Recruiter views applicants |
| PATCH | `/api/applications/:id/status` | Update application status |

## Authentication

Protected endpoints require a JWT token.

Add the following header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Application Statuses

- Applied
- Under Review
- Shortlisted
- Rejected
- Selected

## Testing

All APIs can be tested using Postman.

Test authentication, job management, resume uploads, candidate applications, recruiter permissions, and application status updates.

## Environment and Security

- Passwords are hashed before storage.
- JWT authentication protects private endpoints.
- Role-based authorization restricts recruiter and candidate actions.
- Resume files are stored using Cloudinary.
- Environment credentials are stored outside the source code.

## Author

Developed as a backend recruitment platform project using Node.js, Express.js, and MongoDB.
## Project Submission – Elite Employment Hub

**Live Backend URL:**  
https://elite-employment-hub.onrender.com

**GitHub Repository:**  
https://github.com/NiraliPriti/elite-employment-hub

**Postman Collection:**  
`postman/Elite-Employment-Hub.postman_collection.json`

### API Documentation
The Postman collection is available in the `postman` folder of this repository. Import it into Postman to test the APIs.

**Note:** The live URL is the backend API, not a frontend website. Use Postman to test its endpoints.
