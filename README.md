# HelpDesk – IT Support Ticket Management System

A MERN stack web application designed to simplify IT support operations by allowing users to raise support tickets, track their progress, and communicate with support administrators.

## Project Overview

HelpDesk is a web-based IT support ticket management system developed using MongoDB, Express.js, React.js, and Node.js.

The application provides separate interfaces for users and administrators with secure authentication and role-based access control.

## Features

### User Features
- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- Create IT support tickets.
- Select ticket category and priority.
- View and track submitted tickets.
- View assigned tickets.
- Access ticket details.
- Add and view comments.

### Administrator Features
- Admin dashboard with ticket statistics.
- View and manage support tickets.
- Update ticket status.
- Assign tickets to users.
- Access ticket details and comments.
- Manage ticket workflows.

### Security and Validation
- Password hashing using bcrypt.
- JWT authentication.
- Role-based authorization.
- Protected API routes.
- Request validation using express-validator.
- MongoDB data validation using Mongoose.
- Environment variables for sensitive configuration.
- Helmet security middleware.

## Technologies Used

| Area | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios |
| Validation | express-validator |
| Development | VS Code, Code0 |

## Project Architecture

```text
HelpDesk/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
├── documentation/
│   ├── CODE0_DEVELOPMENT_REPORT.md
│   └── code0-evidence/
│
└── README.md
```

## Application Workflow

1. Users register or log in.
2. The backend authenticates users and generates JWT tokens.
3. Authenticated users create and view support tickets.
4. Ticket information is stored in MongoDB.
5. Administrators view tickets and manage their status.
6. Administrators can assign tickets to users.
7. Users and permitted administrators or assignees communicate through ticket comments.

## Installation and Execution

### Prerequisites

- Node.js and npm
- MongoDB local installation or MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/vibin6765/HelpDesk-IT-Support-System.git
cd HelpDesk-IT-Support-System
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=1d
ADMIN_NAME=your_admin_name
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Use your own MongoDB connection string and strong secrets. Never upload the `.env` file to GitHub.

Start the backend:

```bash
npm run dev
```

### 3. Create an Administrator Account

With the backend environment configured, run:

```bash
node scripts/createAdmin.js
```

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Testing

The following major workflows were tested:

1. User registration and duplicate email validation.
2. User login and JWT token storage.
3. User dashboard ticket retrieval.
4. Ticket creation and MongoDB persistence.
5. Ticket details retrieval.
6. Ticket comments retrieval and submission.
7. Administrator dashboard statistics.
8. Administrator ticket status updates.
9. Ticket assignment.
10. Role-based access and protected API verification.

All 10 integration test workflows passed during development.

## Code0 AI-Assisted Development

The Code0 VS Code extension was used during development for code analysis and review.

Four documented development activities were completed:

1. **Architecture Review:** Reviewed frontend and backend architecture, project structure, authentication flow and security recommendations.
2. **MongoDB Schema Review:** Examined User, Ticket and Comment models, field validation, relationships and database design.
3. **API and Ticket Workflow Review:** Reviewed API routes, controllers, authentication, authorization and ticket management workflows.
4. **Frontend–Backend Integration Review:** Examined Axios configuration, JWT handling, React authentication flow and API integration.

Code0 was used as a development assistant. Its suggestions were independently reviewed against the project source code, and relevant improvements were implemented and tested.

Detailed reports and screenshots are available in:

`documentation/CODE0_DEVELOPMENT_REPORT.md`

`documentation/code0-evidence/`

## Known Limitations

- The application is configured for local development and requires backend and MongoDB services to be running.
- JWT tokens are stored in browser local storage.
- Production deployment and HTTPS configuration are not included.
- Advanced features such as email notifications and ticket pagination are not currently implemented.

## Future Enhancements

- Email notifications for ticket updates.
- Advanced ticket search and filtering.
- Pagination for large ticket collections.
- Ticket activity history.
- Production deployment and monitoring.

## Author

**Developed as part of the Frigga Cloud Labs internship assessment.**

## License

This project was developed for educational and internship assessment purposes.
