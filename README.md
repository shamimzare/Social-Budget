# Exam #2: "Social Budget"

## Student: s327306 ZARE SHAMIM 

## React Client Application Routes

- Route `/`: Home page for all users that show the phases .
- Route `/login`: Loggin page

## Main React Components

- `Header` (in `Header.jsx`): Displays the header for all pages except the login page, including buttons for login/logout and the currently logged-in username.
- `Home` (in `Home.mjs`): Fetches and displays the current phase for all users, rendering the appropriate component based on the current phase.
- `Login` (in `Login.mjs`): Handles user authentication.
- `PhaseZero` (in `PhaseZero.mjs`): Allows the admin to set the budget, while other users see an informational message.
- `PhaseOne` (in `PhaseOne.mjs`): Enables users (both admin and members) to submit proposals.
- `PhaseTwo` (in `PhaseTwo.mjs`): Allows users (both admin and members) to rate the submitted proposals.
- `PhaseThree` (in `PhaseThree.mjs`): Displays both approved and unapproved proposals to all users.

## API Server

### Authentication Routes

- POST `/api/sessions`: Authenticates a user using their username and password.
  - request parameters and request body content: `{ username: string, password: string }`
  - response body content: `{ user: object }` on success
  - Status Codes: `200 OK` on success, `401 Unauthorized` on failure
- GET `/api/sessions/current`: Retrieves the current user's authentication session.
  - Response: `{ user: object }` if authenticated, `{ error: "Not authenticated" }` if not
  - Status Codes: `200 OK` if authenticated, `401 Unauthorized` if not
- DELETE `/api/sessions/current`: Logs out the current user.
  - Response: `{}`
  - Status Codes: `200 OK`

### Phase Management Routes

- GET `/api/current/phase`: Retrieves the current phase of the application.
  - Response: `{ phase: object }`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure
- PATCH `/api/current/phase`: Advances the application to the next phase.
  - Response: `{ phase: object }`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure

### Budget Management Routes

- POST `/api/admin/budget`: Sets the budget amount.
  - Request Body: `{ amount: number }`
  - Response: `{ budget: object }`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure
- GET `/api/budgets`: Retrieves the current budget amount.
  - Response: `{ budget: object }`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure

### Proposal Management Routes

- GET `/api/proposals`: Retrieves proposals submitted by the current user.
  - Response: `{ proposals: array }`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure
- GET `/api/proposals/all`: Retrieves all proposals in the system.
  - Response: `{ proposals: array }`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure
- GET `/api/proposals/preference`: Retrieves proposals based on user preferences.
  - Response: `{ proposals: array }`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure
- POST `/api/proposals`: Creates a new proposal.
  - Request Body: `{ estimated_cost: number, description: string }`
  - Response: `{ proposals: object }`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure
- DELETE `/api/proposals/:id`: Deletes a proposal by ID.
  - Response: `{}`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure
- PATCH `/api/proposals/:id`: Updates a proposal by ID.
  - Request Body: `{ estimated_cost: number, description: string }`
  - Response: `{}`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure
- POST `/api/proposals/:id/vote`: Submits a score for a proposal.
  - Request Body: `{ score: number }`
  - Response: `{}`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure

### Restarting Route

- POST `/api/admin/restart-voting`: Resets the scoring process for proposals.
  - Response: `{}`
  - Status Codes: `200 OK`, `500 Internal Server Error` on failure

## Database Tables

- Table `users` - User details with usernam,email and role
- Table `budgets` - budget for next year
- Table `phases` - Phase number
- Table `proposals` - Id of submitter, description and estimated cost
- Table `votes` - Id of submitter, Id of the proposal, score

## Screenshots

![Screenshot1](./screenshot1.png)
![Screenshot2](./screenshot2.png)

## Users Credentials

- username: admin, password: admin123
- username: "john_doe", password: password123
- username: "jane_doe", password: securepass
- username: "user_one", password: userpassword
