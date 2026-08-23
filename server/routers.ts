import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { z } from "zod";
import { getGradesByUserId, upsertGrade } from "./db";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  grades: router({
    list: protectedProcedure.query(({ ctx }) => getGradesByUserId(ctx.user.id)),
    save: protectedProcedure
      .input(z.object({
        subject: z.enum(["Arabic", "English", "Physics", "Chemistry", "Biology"]),
        score: z.number().int().min(0).max(100),
        recordedOn: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      }))
      .mutation(({ ctx, input }) => upsertGrade({ ...input, userId: ctx.user.id })),
  }),
});

export type AppRouter = typeof appRouter;
