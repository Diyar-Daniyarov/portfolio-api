# Assignment 2 — Personal Portfolio Management System

**Name:** Daniyarov Diyar  
**Group:** SE-2510

## Objective

Create a portfolio API using Node.js and Express to practise MVC architecture, CRUD operations, modular routes, middleware and error handling.

## 1. Project setup

I initialized the project with `npm init -y` and installed Express. I created the server in `app.js` and used `express.json()` to read JSON request bodies. The server runs on port 3000.

![Project setup](screenshots/setup.png)

## 2. MVC architecture

I divided the project into separate files:

- `models/profileModel.js` stores the profiles in an array and manages their data.
- `controllers/profileController.js` processes requests and returns JSON responses.
- `routes/profileRoutes.js` connects HTTP endpoints to controller functions using `express.Router()`.
- `middleware/validateProfile.js` checks the fields before creating or updating a profile.
- `app.js` connects the router, middleware and error handlers.

Each profile has an ID, name, email, title and biography. Changes are stored in memory and reset when the server restarts.

## 3. API endpoints and Postman tests

| Method | Endpoint | Description | Success status |
|---|---|---|---|
| GET | /api/profiles | Get all profiles | 200 |
| GET | /api/profiles/:id | Get a profile by ID | 200 |
| POST | /api/profiles | Create a profile | 201 |
| PUT | /api/profiles/:id | Update a profile | 200 |
| DELETE | /api/profiles/:id | Delete a profile | 200 |

### Get all profiles

The controller returns the array from the model.

![GET all profiles](screenshots/get-all.png)

### Get a specific profile

The controller reads the ID from `req.params.id` and searches for the profile.

![GET profile by ID](screenshots/get-one.png)

### Create a profile

The POST request sends profile information in JSON. The model generates a new ID and adds the profile to the array.

![POST request](screenshots/post.png)

### Update a profile

The PUT request changes the existing profile using its ID and the submitted fields.

![PUT request](screenshots/put.png)

### Delete a profile

The model finds the profile using its ID and removes it from the array with `splice()`.

![DELETE request](screenshots/delete.png)

## 4. Validation and error handling

I added middleware to check that all four submitted fields are non-empty strings. Invalid data returns 400 Bad Request.

### Missing fields

![Missing fields test](screenshots/validation-missing.png)

### Incorrect field type

![Incorrect field type test](screenshots/validation-type.png)

### Profile not found

If the requested ID does not exist, the server returns 404.

![Missing profile test](screenshots/not-found.png)

### Unknown route

A middleware function in app.js returns a JSON error for unknown routes.

![Unknown route test](screenshots/unknown-route.png)

### Malformed JSON

The centralized error handler returns 400 when JSON parsing fails.

![Malformed JSON test](screenshots/invalid-json.png)

### Unexpected error

I tested HTTP 500 using a temporary route that throws an error. I removed this route after testing.

![Server error test](screenshots/server-error.png)

## How to run

Run these commands in the project folder:

```bash
npm install
npm start
```

Send requests using Postman to http://localhost:3000/api/profiles.

## Summary

In this assignment I learned how to organize a backend into models, controllers and routes. I also practised working with GET, POST, PUT and DELETE requests in Postman and learned how middleware validates data and how the server handles errors.
