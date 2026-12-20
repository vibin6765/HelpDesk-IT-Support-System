# Code0 Development Report

## Activity 1 – Project Architecture Review

**Objective:** Understand the overall architecture and structure of the HelpDesk MERN application.

**How Code0 helped:**
- Analyzed the frontend and backend project structure.
- Explained the responsibilities of React, Express, Node.js, and MongoDB.
- Helped trace the authentication flow using JWT.
- Reviewed routes, controllers, models, and middleware.
- Suggested possible architectural improvements.

**Independent verification:**
- Inspected the actual backend folders and source files.
- Reviewed route files, controllers, and Mongoose models.
- Compared Code0's explanations with the existing project implementation.

**Outcome:** Gained a clear understanding of the MERN architecture and how the frontend, backend, and database communicate.

**Learning:** Understood separation of concerns, REST API architecture, JWT authentication, and modular project organization.

## Activity 2 – MongoDB Database Schema Review

**Objective:** Review the database design and relationships between User, Ticket, and Comment collections.

**How Code0 helped:**
- Analyzed the User, Ticket, and Comment Mongoose models.
- Explained schema fields, data types, validation, and timestamps.
- Identified relationships using MongoDB ObjectId references.
- Suggested possible improvements involving indexing and data integrity.

**Independent verification:**
- Opened and inspected the actual Mongoose model files.
- Checked required fields, enum values, references, and validation rules.
- Verified the relationship between users, tickets, and comments.

**Outcome:** Improved understanding of the application's database structure and how related records are connected.

**Learning:** Learned Mongoose schemas, ObjectId references, document relationships, validation, and database design.


## Activity 3 – API and Ticket Workflow Review

**Objective:** Review backend API routes, authentication, authorization, ticket management, comments, and error handling.

**How Code0 helped:**
- Analyzed Express routes, controllers, and authentication middleware.
- Helped trace registration, login, JWT authentication, ticket CRUD, comments, and admin operations.
- Identified an authorization inconsistency between ticket viewing and comment access.

**Independent verification:**
- Manually inspected `ticketController.js` and `commentController.js`.
- Compared the access rules for ticket creators, assigned support users, admins, and unrelated users.
- Verified that the updated backend restarted successfully.

**Changes made:**
- Updated `getTickets` to show tickets created by or assigned to the logged-in user.
- Updated `getTicketById` to allow admins, ticket creators, and assigned users.
- Added MongoDB ObjectId validation to ticket assignment and comment operations.
- Improved the comment access helper.

**Outcome:** Ticket and comment authorization rules are now consistent. Existing ticket creation, updates, deletion, assignment, statistics, and comment functionality were preserved.

**Learning:** Improved understanding of Express controllers, JWT-based authentication, role-based authorization, MongoDB ObjectId validation, and secure API development.

## Activity 4 – Frontend and Backend Integration Review

**Objective:** Review communication between the React frontend and Express backend, including Axios, JWT authentication, protected routes, ticket operations, and error handling.

**How Code0 helped:**
- Traced the request flow from React components through Axios and Express routes to controllers and MongoDB.
- Reviewed registration, login, ticket creation, ticket retrieval, updates, comments, and admin statistics.
- Identified possible improvements involving token storage, CORS, pagination, error handling, and API performance.

**Independent verification:**
- Reviewed the Axios integration and backend controller implementations.
- Compared Code0's authorization findings with the actual updated ticket and comment controllers.
- Considered the results of the earlier ten integration tests.
- Corrected outdated findings in the AI-generated report before accepting its conclusions.

**Outcome:** Improved understanding of the complete frontend-to-backend request lifecycle and identified future improvements without introducing unnecessary changes to the working application.

**Learning:** Learned how Axios interceptors, JWT authentication, Express middleware, REST APIs, and MongoDB work together in a MERN application.

**Known limitation:** JWT is currently stored in localStorage. HttpOnly cookie-based authentication and additional production security hardening remain possible future improvements.
