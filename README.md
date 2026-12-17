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
- Manually tested: Adding, editing and deleting applications, changing statuses, searching and filtering applications, and checking dashboard statistics.
- Limitations: no authentication (single shared list), no pagination, no frontend automated tests.

## AI development experience: Code0
### 1. Understanding Project Architecture
- **What I asked Code0:** Analyze the existing JobTrack project architecture and explain how the frontend and backend communicate.
- **How it helped:** Explained the flow between React components, API routes, controllers, Mongoose models and MongoDB.
- **What I verified myself:** Checked the actual project files and understood the request-response flow.
- **Outcome:** Gained a better understanding of the MERN stack architecture.

### 2. Code Review and Improvements
- **What I asked Code0:** Review my JobTrack application and identify possible improvements.
- **How it helped:** Identified areas to consider improving, including input validation, error handling, logging and business logic.
- **What I verified myself:** Reviewed the recommendations against my existing implementation.
- **Outcome:** Identified potential improvements to make the application more reliable.

### 3. Testing and Verification
- **What I asked Code0:** Review the existing application functionality and testing approach.
- **How it helped:** Helped me understand the API testing structure and important scenarios to verify.
- **What I verified myself:** Ran the backend test suite and manually tested the frontend.
- **Outcome:** Successfully passed all 13 backend tests and verified the main application features.