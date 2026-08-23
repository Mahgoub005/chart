import { beforeEach, describe, expect, it, vi } from "vitest";

const { getGradesByUserId, upsertGrade } = vi.hoisted(() => ({ getGradesByUserId: vi.fn(), upsertGrade: vi.fn() }));

vi.mock("./db", () => ({ getGradesByUserId, upsertGrade }));

import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

function createContext(user?: NonNullable<TrpcContext["user"]>): TrpcContext {
  return {
    user,
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: { clearCookie: () => undefined } as TrpcContext["res"],
  };
}

const authenticatedUser = {
  id: 42,
  openId: "sample-user",
  email: "sample@example.com",
  name: "Sample User",
  loginMethod: "manus",
  role: "user" as const,
  createdAt: new Date(),
  updatedAt: new Date(),
  lastSignedIn: new Date(),
};

describe("grades procedures", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("requires an authenticated user to list grades", async () => {
    const caller = appRouter.createCaller(createContext());
    await expect(caller.grades.list()).rejects.toMatchObject({ code: "UNAUTHORIZED" });
  });

  it("requires an authenticated user to save grades", async () => {
    const caller = appRouter.createCaller(createContext());
    await expect(caller.grades.save({ subject: "Arabic", score: 88, recordedOn: "2026-08-13" })).rejects.toMatchObject({ code: "UNAUTHORIZED" });
  });

  it("lists grades for the authenticated user", async () => {
    getGradesByUserId.mockResolvedValue([{ id: 1, userId: 42, subject: "Arabic", score: 88, recordedOn: "2026-08-13", createdAt: new Date(), updatedAt: new Date() }]);
    const caller = appRouter.createCaller(createContext(authenticatedUser));
    const result = await caller.grades.list();
    expect(getGradesByUserId).toHaveBeenCalledWith(42);
    expect(result[0]?.recordedOn).toBe("2026-08-13");
  });

  it("saves a validated dated grade for the authenticated user", async () => {
    upsertGrade.mockResolvedValue([{ id: 1, userId: 42, subject: "Biology", score: 93, recordedOn: "2026-08-12", createdAt: new Date(), updatedAt: new Date() }]);
    const caller = appRouter.createCaller(createContext(authenticatedUser));
    await caller.grades.save({ subject: "Biology", score: 93, recordedOn: "2026-08-12" });
    expect(upsertGrade).toHaveBeenCalledWith({ userId: 42, subject: "Biology", score: 93, recordedOn: "2026-08-12" });
  });
});
