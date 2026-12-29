# Broadband Networks – Tech Club Platform

A web platform for a student technology club, with public pages for club information and activities and an administrative interface for maintaining events, projects, team details, and subscriber communications.

## Features

- Public-facing Home, About, Activities, Projects, and Team pages
- Admin sign-in and protected administration routes
- Event creation, listing, editing, and deletion
- Team-member and project management
- Image uploads for event and team content
- Newsletter subscription and email communication workflows
- JWT-based route protection in the backend

## Technology stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 18, React Router, Axios, Framer Motion, React Icons |
| Backend | Node.js, Express |
| Database | MySQL |
| Authentication | JSON Web Tokens, bcryptjs dependency |
| Utilities | Multer, Nodemailer, dotenv, CORS |

## Project structure

```text
.
├── public/
├── src/                 # React pages and components
├── server/
│   ├── server.js        # Express API
│   └── uploads/         # Uploaded media
└── package.json
```

## Run locally

### Prerequisites

- Node.js and npm
- MySQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Klu2300033262/BBN.git
cd BBN
npm install
```

### 2. Configure the backend

Create the required MySQL database and tables for the application. Configure the database connection and email settings through environment variables in a local server environment file. Do not commit passwords, tokens, or email credentials.

The backend currently starts on port `5000`.

### 3. Start the backend

```bash
npm run server
```

### 4. Start the frontend

In another terminal:

```bash
npm start
```

The frontend development server will display its local URL in the terminal.

## Available scripts

```bash
npm start       # Start the React development server
npm run build   # Create a production frontend build
npm run server  # Start the Express backend
```

## Security and deployment checklist

- Store database, JWT, and SMTP settings in environment variables.
- Rotate any credentials that may have been committed to repository history.
- Remove debug logging of secrets and tokens.
- Use parameterized database queries and validate request data.
- Restrict CORS and protect administrative endpoints before deployment.

## Author

**Batchu Lasya Srivalli**  
[GitHub profile](https://github.com/Klu2300033262)
