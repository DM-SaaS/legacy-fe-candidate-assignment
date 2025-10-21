import { describe, it, expect } from "vitest";
import request from "supertest";
import { ethers } from "ethers";
import app from "../index.js";

describe("POST /verify-signature", () => {
  it("should return 200 with valid signature and nonce", async () => {
    const nonceResponse = await request(app).get("/nonce");
    const nonce = nonceResponse.body.nonce;

    const wallet = ethers.Wallet.createRandom();
    const message = `Test message [nonce:${nonce}][ts:${Date.now()}]`;
    const signature = wallet.signMessageSync(message);

    const response = await request(app)
      .post("/verify-signature")
      .send({ message, signature })
      .expect(200);

    expect(response.body).toMatchObject({
      isValid: true,
      signer: wallet.address,
      originalMessage: message,
    });
  });

  it("should return 400 with invalid signature", async () => {
    const nonceResponse = await request(app).get("/nonce");
    const nonce = nonceResponse.body.nonce;
    const message = `Test message [nonce:${nonce}][ts:${Date.now()}]`;

    const response = await request(app)
      .post("/verify-signature")
      .send({
        message,
        signature: "0xinvalid",
      })
      .expect(400);

    expect(response.body).toHaveProperty("error", "Invalid signature");
    expect(response.body.details).toBeTruthy();
  });

  it("should return 400 when message is missing", async () => {
    const response = await request(app)
      .post("/verify-signature")
      .send({ signature: "0x123" })
      .expect(400);

    expect(response.body).toHaveProperty("error", "Invalid data");
    expect(response.body.details).toBeTruthy();
  });

  it("should return 400 when signature is missing", async () => {
    const response = await request(app)
      .post("/verify-signature")
      .send({ message: "Test" })
      .expect(400);

    expect(response.body).toHaveProperty("error", "Invalid data");
    expect(response.body.details).toBeTruthy();
  });

  it("should return 400 when message is not a string", async () => {
    const response = await request(app)
      .post("/verify-signature")
      .send({ message: 123, signature: "0x123" })
      .expect(400);

    expect(response.body).toHaveProperty("error", "Invalid data");
    expect(response.body.details).toBeTruthy();
  });

  it("should return 400 when signature is not a string", async () => {
    const response = await request(app)
      .post("/verify-signature")
      .send({ message: "Test", signature: 123 })
      .expect(400);

    expect(response.body).toHaveProperty("error", "Invalid data");
    expect(response.body.details).toBeTruthy();
  });

  it("should handle empty base message with valid signature and nonce", async () => {
    const nonceResponse = await request(app).get("/nonce");
    const nonce = nonceResponse.body.nonce;

    const wallet = ethers.Wallet.createRandom();
    const message = `[nonce:${nonce}][ts:${Date.now()}]`;
    const signature = wallet.signMessageSync(message);

    const response = await request(app)
      .post("/verify-signature")
      .send({ message, signature })
      .expect(200);

    expect(response.body.isValid).toBe(true);
  });
});

describe("GET /health", () => {
  it("should return 200 with status ok", async () => {
    const response = await request(app).get("/health").expect(200);

    expect(response.body).toMatchObject({
      status: "ok",
    });
    expect(response.body).toHaveProperty("timestamp");
  });
});

describe("404 handler", () => {
  it("should return 404 for unknown routes", async () => {
    const response = await request(app).get("/unknown-route").expect(404);

    expect(response.body).toHaveProperty("error", "Not found");
  });
});
