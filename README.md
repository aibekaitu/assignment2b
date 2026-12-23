# Assignment 2: Personal Portfolio Management System

Name: Aibek Baimakhan  
Group: SE-2512

## Objective
Build a backend REST API with Node.js and Express.js for managing personal profiles. The main goal is to practice MVC structure, modular routing with `express.Router()`, middleware, and error handling. Frontend is not needed, so everything is tested in Postman.

## Project Structure
```text
portfolio-api/
  app.js
  package.json
  data/profiles.json
  models/profileModel.js
  controllers/profileController.js
  routes/profileRoutes.js
  middleware/logger.js
  middleware/validateProfile.js
  screenshots/
  README.md
```

## Steps

### Step 1. Project Setup
Initialized the Node.js project with `npm init -y` and installed Express with `npm install express`. Added `start` and `dev` scripts to `package.json`.

![Step 1 Setup](screenshots/step1-setup.png)

### Step 2. Data File and Model
Created `data/profiles.json` to keep profile records (`id`, `name`, `email`, `title`, `bio`) and `models/profileModel.js` to read and write data with `fs`. The model only works with data and does not handle HTTP requests or responses.

![Step 2 Model](screenshots/step2-model.jpg)
![Step 2 Model Part 2](screenshots/step2-model-part2.png)

### Step 3. Middleware
Added `middleware/logger.js` to print method, URL, status code, and response time in the terminal. Added `middleware/validateProfile.js` to check required fields (`name`, `email`, `title`, `bio`) and basic email format before `POST` and `PUT` requests reach the controller.

![Step 3 Middleware](screenshots/step3-middleware.png)

### Step 4. Controller and Routes
Implemented CRUD handlers in `controllers/profileController.js`, including ID validation and `404` responses when a profile does not exist. Connected all endpoints inside `routes/profileRoutes.js` using `express.Router()`.

![Step 4 Routes and Controller](screenshots/step4-routes.png)
![Step 4 Controller Part 2](screenshots/step4-routes-part2.png)

### Step 5. Express Server and Error Handling
Configured `app.js` on port `3000` with `express.json()`, request logger, `/api/profiles` router, a `404` handler for unknown routes, and a centralized 4-parameter error handler at the bottom (returns `400` for broken JSON syntax and `500` for unexpected server errors).

![Step 5 App and Running Server](screenshots/step5-server.png)

## How to Run
```bash
npm install
npm start
```
Server runs on `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description | Status Codes |
| --- | --- | --- | --- |
| GET | `/api/profiles` | Get all profiles | 200 |
| GET | `/api/profiles/:id` | Get profile by ID | 200, 400, 404 |
| POST | `/api/profiles` | Create a new profile | 201, 400 |
| PUT | `/api/profiles/:id` | Update existing profile | 200, 400, 404 |
| DELETE | `/api/profiles/:id` | Delete profile | 200, 400, 404 |

## Testing in Postman

### GET /api/profiles (200 OK)
![GET all](screenshots/test-get-all.png)

### GET /api/profiles/1 (200 OK)
![GET by id](screenshots/test-get-one.png)

### GET /api/profiles/999 (404 Not Found)
![GET not found](screenshots/test-get-404.png)

### GET /api/profiles/abc (400 Bad Request)
![GET invalid id](screenshots/test-get-invalid-id.png)

### POST /api/profiles (201 Created)
![POST valid](screenshots/test-post-valid.png)

### POST /api/profiles - missing field (400 Bad Request)
![POST missing field](screenshots/test-post-400.png)

### POST /api/profiles - invalid JSON syntax (400 Bad Request)
![POST broken json](screenshots/test-post-bad-json.png)

### PUT /api/profiles/1 (200 OK)
![PUT valid](screenshots/test-put.png)

### DELETE /api/profiles/2 (200 OK)
![DELETE valid](screenshots/test-delete.png)

### GET /api/unknown (404 Not Found)
![Unknown route](screenshots/test-unknown-404.png)

### Unexpected Server Error (500 Internal Server Error)
Tested by temporarily breaking `data/profiles.json` so `JSON.parse()` throws an error, then restored the file.

![Server error 500](screenshots/test-500.png)

## Work Process Summary
I set up the Express server first and split the code into `models`, `controllers`, `routes`, and `middleware` folders so everything does one job instead of putting all logic in `app.js`. After finishing CRUD operations on `/api/profiles`, I added validation middleware and centralized error handling at the end of `app.js`. Testing in Postman helped verify both normal requests and error cases (missing fields, invalid IDs, broken JSON, unknown routes, and file read errors).
