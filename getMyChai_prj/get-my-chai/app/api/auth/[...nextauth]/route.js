import NextAuth from 'next-auth'
// import AppleProvider from 'next-auth/providers/apple'
// import FacebookProvider from 'next-auth/providers/facebook'
// import GoogleProvider from 'next-auth/providers/google'
// import EmailProvider from 'next-auth/providers/email'
import GitHubProvider from "next-auth/providers/github";
import mongoose from "mongoose";
import connectDb from '@/db/connectDb';
import User from '@/models/User';
import Payment from '@/models/Payment';
 

export const authoptions =  NextAuth({
    providers: [
      // OAuth authentication providers...
      GitHubProvider({
        clientId: process.env.GITHUB_ID,
        clientSecret: process.env.GITHUB_SECRET
      }),
    //   AppleProvider({
    //     clientId: process.env.APPLE_ID,
    //     clientSecret: process.env.APPLE_SECRET
    //   }),
    //   FacebookProvider({
    //     clientId: process.env.FACEBOOK_ID,
    //     clientSecret: process.env.FACEBOOK_SECRET
    //   }),
    //   GoogleProvider({
    //     clientId: process.env.GOOGLE_ID,
    //     clientSecret: process.env.GOOGLE_SECRET
    //   }),
    //   // Passwordless / email sign in
    //   EmailProvider({
    //     server: process.env.MAIL_SERVER,
    //     from: 'NextAuth.js <no-reply@example.com>'
    //   }),
    ],
    pages: {
      signIn: "/login",
    },
    callbacks: {
      async signIn({ user, account }) {
        if (account?.provider === "github") {
          await connectDb()
          const currentUser = await User.findOne({ email: user.email })
          if (!currentUser) {
            await User.create({
              email: user.email,
              username: user.email.split("@")[0],
            })
          }
          return true
        }
        return true
      },
      async jwt({ token, user, account }) {
        if (account?.provider === "github" && user?.email) {
          await connectDb()
          const dbUser = await User.findOne({ email: user.email })
          if (dbUser) {
            token.username = dbUser.username
            token.id = dbUser._id?.toString?.()
          }
        }
        return token
      },
      async session({ session, token }) {
        if (session?.user) {
          session.user.username = token?.username ?? session.user.name
          session.user.name = token?.username ?? session.user.name
          session.user.id = token?.id
          if (!session.user.username && session.user.email) {
            await connectDb()
            const dbUser = await User.findOne({ email: session.user.email })
            if (dbUser) {
              session.user.username = dbUser.username
              session.user.name = dbUser.username
              session.user.id = dbUser._id?.toString?.()
            }
          }
        }
        return session
      },
      redirect({ url, baseUrl }) {
        // After sign in from login page, send user to dashboard
        const fromLogin = url === baseUrl || url === `${baseUrl}/` || url === `${baseUrl}/login`
        if (fromLogin) return `${baseUrl}/dashboard`
        if (url.startsWith("/")) return `${baseUrl}${url}`
        try {
          if (new URL(url).origin === baseUrl) return url
        } catch (_) {}
        return `${baseUrl}/dashboard`
      },
    },
  })

  export { authoptions as GET, authoptions as POST}