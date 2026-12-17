# JobTrack: Job Application Tracker (MERN)

A full-stack web app to track internship and job applications in one place, so nothing falls through the cracks during a busy search.

## Application Screenshots

### Dashboard
![JobTrack Dashboard](screenshots/dashboard.png)

### Application Management
![Application Management](screenshots/applications.png)

## Problem it solves
Applications end up scattered across emails, spreadsheets and bookmarks. JobTrack keeps company, role, status, date, link and notes together, with search, status filters and a summary of where every application stands.

## Features
- Add, edit, delete applications (company, role, status, applied date, location, job link, notes)
- Quick status change from the list (Applied, Interview, Offer, Rejected)
- Search by company or role, filter by status
- Live summary counts per status
- Server-side validation (required fields, enum status, URL format, length limits) and client-side validation
- Central error handling: clear 400 / 404 / 500 responses, malformed JSON and bad ids handled
- Automated API tests (Jest + Supertest + in-memory MongoDB)

## Tech stack
MongoDB (Mongoose) · Express.js · React.js (Vite) · Node.js

## Architecture
```
server/
  src/
    config/db.js              MongoDB connection
    models/Application.js     Mongoose schema + validation
    controllers/              Request handling logic
    routes/                   REST routes
    middleware/               asyncHandler, notFound, errorHandler
    app.js                    Express app (exported for tests)
    server.js                 Entry point
  tests/applications.test.js  API tests
client/
  src/
    api.js                    Fetch wrapper with error handling
    App.jsx                   State, filters, data loading
    components/               ApplicationForm, ApplicationList
```

### REST API
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications?status=&q=` | List, filter, search |
| GET | `/api/applications/stats` | Counts per status |
| GET | `/api/applications/:id` | Get one |
| POST | `/api/applications` | Create |
| PUT | `/api/applications/:id` | Update |
| DELETE | `/api/applications/:id` | Delete |

## Setup
Prerequisites: Node.js 18+, MongoDB running locally or a MongoDB Atlas URI.

```bash
# 1. Backend
cd server
npm install
cp .env.example .env     # edit MONGODB_URI if needed
npm run dev              # http://localhost:5000

# 2. Frontend (new terminal)
cd client
npm install
npm run dev              # http://localhost:5173
```

## Run tests
```bash
cd server
npm test
```
Tests use `mongodb-memory-server`, so no local database is needed (it downloads a MongoDB binary on first run).

## Testing and known limitations
- Tested: create/validation, list, filter, search (including regex-special characters), stats, update, delete, invalid/missing ids, unknown routes, malformed JSON.
Testing and known limitations

Automated testing:

* 13 backend API tests passed using Jest and Supertest.
* Tested application creation and validation.
* Tested listing, filtering and searching.
* Tested dashboard statistics.
* Tested application updates and deletion.
* Tested invalid IDs, missing records and malformed requests.

Manual testing:

* Added new job applications through the React interface.
* Edited existing application details.
* Deleted applications.
* Changed application statuses.
* Tested company and role search.
* Tested status filtering.
* Verified dashboard summary counts.

Known limitations:

* No user authentication or individual accounts.
* No pagination for large application lists.
* No automated frontend tests.
* Designed primarily for individual application tracking.
- Limitations: no authentication (single shared list), no pagination, no frontend automated tests.

## AI development experience: Code0

AI Development Experience: Code0

Code0, the AI development extension for VS Code, was used during the development of JobTrack to understand the existing project architecture, trace application workflows and review the backend implementation.

Activity 1: Understanding Project Architecture

* What I asked Code0: Analyze the existing JobTrack project architecture.
* How it helped: Code0 identified the important frontend and backend files, including ApplicationList.jsx, applicationController.js, Application.js, applicationRoutes.js and app.js. It explained how these components interact.
* What I verified independently: Opened the identified files in VS Code and checked their actual implementation and relationships.
* Outcome: Gained a clearer understanding of the application’s overall architecture and the responsibilities of individual components.

Activity 2: Understanding the Application Data Flow

* What I asked Code0: Explain how data travels between the React frontend, Express APIs and MongoDB.
* How it helped: Code0 explained the complete CRUD workflow, from React components through api.js, Express routes, controllers and Mongoose models to MongoDB.
* What I verified independently: Inspected the corresponding frontend and backend files to understand the API requests, database operations and responses.
* Outcome: Understood how the frontend communicates with the backend and how application data is created, retrieved, updated and deleted.

Activity 3: Code Review and Testing

* What I asked Code0: Review the JobTrack MERN application and identify areas for improvement.
* How it helped: Code0 examined the database configuration, error-handling middleware, asynchronous error handling, server entry point and backend tests. It also suggested additional improvements involving rate limiting, request validation, logging and business-logic validation.
* What I verified independently: Reviewed the relevant implementation and executed the backend test suite using npm test.
* Outcome: Successfully verified all 13 backend tests. The review also identified additional improvements that could be considered for future development.

Conclusion

Code0 assisted in understanding the existing codebase, following application workflows and reviewing implementation quality. Its suggestions were evaluated against the actual source code, and backend functionality was independently tested before finalizing the project.
