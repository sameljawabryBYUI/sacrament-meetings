import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { authConfig } from "./auth.config";

const BISHOPRIC_USER = {
  id: "1",
  name: "Bishopric Member",
  email: process.env.BISHOPRIC_EMAIL ?? "bishopric@ward.org",
  password: process.env.BISHOPRIC_PASSWORD ?? "sacrament2026",
};

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({
            email: z.string().email(),
            password: z.string().min(6),
          })
          .safeParse(credentials);

        if (!parsedCredentials.success) {
          return null;
        }

        const { email, password } = parsedCredentials.data;

        if (
          email.toLowerCase() === BISHOPRIC_USER.email.toLowerCase() &&
          password === BISHOPRIC_USER.password
        ) {
          return {
            id: BISHOPRIC_USER.id,
            name: BISHOPRIC_USER.name,
            email: BISHOPRIC_USER.email,
          };
        }

        return null;
      },
    }),
  ],
});