import { afterEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../src/app.js";

describe("Users API", () => {
  it("GET /users returns the users array as JSON", async () => {
    const response = await request(app).get("/users");

    assert.equal(response.status, 200);
    assert.ok(Array.isArray(response.body));
    assert.ok(response.body.some((user) => user.username === "john"));
  });

  it("POST /users creates a user and returns 201 with createdAt", async () => {
    const response = await request(app)
      .post("/users")
      .send({ username: "jane", email: "jane@example.com" });

    assert.equal(response.status, 201);
    assert.equal(response.body.username, "jane");
    assert.equal(response.body.email, "jane@example.com");
    assert.ok(response.body.createdAt);
    assert.ok(!Number.isNaN(Date.parse(response.body.createdAt)));
  });

  it("POST /users returns 400 when username is empty", async () => {
    const response = await request(app)
      .post("/users")
      .send({ username: "   ", email: "jane@example.com" });

    assert.equal(response.status, 400);
    assert.deepEqual(response.body, {
      error: "username and email are required"
    });
  });

  it("POST /users returns 400 when email is missing @", async () => {
    const response = await request(app)
      .post("/users")
      .send({ username: "jane", email: "jane.example.com" });

    assert.equal(response.status, 400);
    assert.deepEqual(response.body, {
      error: "username and email are required"
    });
  });

  it("POST /users returns 400 when the request body is missing", async () => {
    const response = await request(app)
      .post("/users")
      .set("Content-Type", "application/json")
      .send("{}");

    assert.equal(response.status, 400);
    assert.deepEqual(response.body, {
      error: "username and email are required"
    });
  });
});
