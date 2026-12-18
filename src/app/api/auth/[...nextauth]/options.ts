
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/User";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",

      credentials: {
        identifier: {
          label: "Email or Username",
          type: "text",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials: any): Promise<any> {
        await dbConnect();

        if (!credentials?.identifier || !credentials?.password) {
          return null;
        }

        try {
          const identifier = credentials.identifier.trim();

          const user = await UserModel.findOne({
            $or: [
              { email: identifier.toLowerCase() },
              { username: identifier },
            ],
          });

          if (!user) {
            return null;
          }

          // No email verification check required
          const isPasswordCorrect = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (!isPasswordCorrect) {
            return null;
          }

          return {
            id: user._id.toString(),
            _id: user._id.toString(),
            username: user.username,
            email: user.email,
            isVerified: user.isVerified,
            isAcceptingMessages: user.isAcceptingMessages,
          };

        } catch (error) {
          console.error("Authentication error:", error);
          return null;
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token._id = (user as any)._id;
        token.username = (user as any).username;
        token.isVerified = (user as any).isVerified;
        token.isAcceptingMessages = (user as any).isAcceptingMessages;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        (session.user as any)._id = token._id;
        (session.user as any).username = token.username;
        (session.user as any).isVerified = token.isVerified;
        (session.user as any).isAcceptingMessages =
          token.isAcceptingMessages;
      }

      return session;
    },
  },

  pages: {
    signIn: "/sign-in",
  },

  session: {
    strategy: "jwt",
  },

  secret: process.env.NEXTAUTH_SECRET,
};
