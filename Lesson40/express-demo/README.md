# Lesson 40 – Express Users API

A small Express.js API built for the Lesson 40 practical assignment. The project uses ES modules (`import` / `export`).

## Requirements

- Node.js 20 or newer
- npm

## Install and run

```bash
npm install
npm start
```

The server listens on port 3000 by default. Set the `PORT` environment variable to use a different port.

## API

### GET /users

Returns a JSON array of users.

Example response:

```json
[
  {
    "username": "john",
    "email": "john@example.com"
  }
]
```

### POST /users

Accepts a JSON request body:

```json
{
  "username": "jane",
  "email": "jane@example.com"
}
```

- `username` must be a non-empty string.
- `email` must be a non-empty string containing `@`.
- Invalid input returns HTTP 400 and a JSON error message.
- Valid input returns HTTP 201 with the submitted fields and an ISO 8601 `createdAt` timestamp.

## Tests

```bash
npm test
```

The tests use Node.js's built-in test runner and Supertest to verify the GET route, successful creation, and invalid request handling.
