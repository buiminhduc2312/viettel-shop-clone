import test from "node:test";
import assert from "node:assert/strict";

import { normalizeUser } from "../src/utils/userNormalizer.ts";

test("normalizeUser handles LoginResponse-like payloads", () => {
  const result = normalizeUser({
    id: "u1",
    email: "login@example.com",
    role: "admin",
    roleId: "r1",
    firstName: "Lan",
    lastName: "Nguyen",
    phone: "0900000001",
    avatar: "https://cdn.example.com/a.png",
    user_id: 10,
    isEmailVerified: true,
  });

  assert.deepEqual(result, {
    id: "u1",
    email: "login@example.com",
    role: "admin",
    roleId: "r1",
    name: undefined,
    fullName: "Lan Nguyen",
    firstName: "Lan",
    lastName: "Nguyen",
    username: undefined,
    phone: "0900000001",
    avatar: "https://cdn.example.com/a.png",
    skype: undefined,
    telegram: undefined,
    userId: 10,
    isEmailVerified: true,
    isReferralTermsAccepted: undefined,
  });
});

test("normalizeUser handles GetMeResponse.user payloads", () => {
  const result = normalizeUser({
    success: true,
    user: {
      id: "u2",
      email: "me@example.com",
      role: "user",
      firstName: "Minh",
      lastName: "Tran",
      avatar: "https://cdn.example.com/me.png",
    },
  });

  assert.deepEqual(result, {
    id: "u2",
    email: "me@example.com",
    role: "user",
    roleId: undefined,
    name: undefined,
    fullName: "Minh Tran",
    firstName: "Minh",
    lastName: "Tran",
    username: undefined,
    phone: undefined,
    avatar: "https://cdn.example.com/me.png",
    skype: undefined,
    telegram: undefined,
    userId: undefined,
    isEmailVerified: undefined,
    isReferralTermsAccepted: undefined,
  });
});

test("normalizeUser handles UpdateProfileResponse.data payloads", () => {
  const result = normalizeUser({
    success: true,
    message: "updated",
    data: {
      id: "u3",
      email: "profile@example.com",
      fullName: "Ha Pham",
      phone: "0900000002",
      avatar: "https://cdn.example.com/p.png",
    },
  });

  assert.deepEqual(result, {
    id: "u3",
    email: "profile@example.com",
    role: undefined,
    roleId: undefined,
    name: undefined,
    fullName: "Ha Pham",
    firstName: undefined,
    lastName: undefined,
    username: undefined,
    phone: "0900000002",
    avatar: "https://cdn.example.com/p.png",
    skype: undefined,
    telegram: undefined,
    userId: undefined,
    isEmailVerified: undefined,
    isReferralTermsAccepted: undefined,
  });
});

test("normalizeUser handles Mongo-style payloads", () => {
  const result = normalizeUser({
    _id: "507f1f77bcf86cd799439011",
    email: "mongo@example.com",
    role: "user",
    first_name: "Bao",
    last_name: "Le",
    phone: "0900000003",
  });

  assert.deepEqual(result, {
    id: "507f1f77bcf86cd799439011",
    email: "mongo@example.com",
    role: "user",
    roleId: undefined,
    name: undefined,
    fullName: "Bao Le",
    firstName: "Bao",
    lastName: "Le",
    username: undefined,
    phone: "0900000003",
    avatar: undefined,
    skype: undefined,
    telegram: undefined,
    userId: undefined,
    isEmailVerified: undefined,
    isReferralTermsAccepted: undefined,
  });
});
