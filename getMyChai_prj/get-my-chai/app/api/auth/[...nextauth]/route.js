
import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import connectDb from "@/db/connectDb";
import User from "@/models/User";

export const authOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account.provider === "github") {
        await connectDb();

        let dbUser = await User.findOne({ email: user.email });

        if (!dbUser) {
          dbUser = await User.create({
            email: user.email,
            username: user.email.split("@")[0],
          });
        }

        console.log("CURRENT USER", dbUser);
      }
      return true;
    },

    async session({ session }) {
      await connectDb();

      const dbUser = await User.findOne({ email: session.user.email });

      if (dbUser) {
        session.user.id = dbUser._id.toString();
        session.user.username = dbUser.username;
      }

      return session;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };























// import NextAuth from 'next-auth'
// // import AppleProvider from 'next-auth/providers/apple'
// // import FacebookProvider from 'next-auth/providers/facebook'
// // import GoogleProvider from 'next-auth/providers/google'
// // import EmailProvider from 'next-auth/providers/email'
// import GitHubProvider from "next-auth/providers/github";
// import mongoose from 'mongoose';
// import connectDb from '@/db/connectDb';
// import User from '@/models/User';
// import Payment from '@/models/Payment';

// export const authOptions= NextAuth({
//   providers: [
//     // OAuth authentication providers...


//   GitHubProvider({
//     clientId: process.env.GITHUB_ID,
//     clientSecret: process.env.GITHUB_SECRET
//   }),
//     // AppleProvider({
//     //   clientId: process.env.APPLE_ID,
//     //   clientSecret: process.env.APPLE_SECRET
//     // }),
//     // FacebookProvider({
//     //   clientId: process.env.FACEBOOK_ID,
//     //   clientSecret: process.env.FACEBOOK_SECRET
//     // }),
//     // GoogleProvider({
//     //   clientId: process.env.GOOGLE_ID,
//     //   clientSecret: process.env.GOOGLE_SECRET
//     // }),
//     // // Passwordless / email sign in
//     // EmailProvider({
//     //   server: process.env.MAIL_SERVER,
//     //   from: 'NextAuth.js <no-reply@example.com>'
//     // }),

//   ],
// callbacks: {
//   async signIn({ user, account, profile, email, credentials }) {
//     if(account.provider=="github"){
//       const client = await mongoose.connect("mongodb://localhost:27017/chai")
//       const currentUser= await User.findOne({email:email})
//       console.log("CURRENT USER",currentUser)
//       if(!currentUser){
//         const newUser = new User({
//           email:email,
//           username:email.split("@")[0],
//         })}
//         await connectDb()
//       return true
//     }
   
   
//   },
//   async session({ session, token, user }) {
//     await connectDb()

//     const dbUser= await User.findOne({email:session.user.email})
//     console.log("DB USER",dbUser)
//     session.user.name = dbUser.toString()
//     return session
//   },
// }
// })

// // callbacks: {
// //   async jwt({ token, profile }) {
// //     if (profile) {
// //       const email =
// //         profile.email ?? `${profile.login}@github.com`;

// //       token.username = email.split("@")[0];
// //       token.email = email;
// //     }
// //     console.log("TOKEN",profile,token)
// //     return token;
// //   },

// //   async session({ session, token }) {
// //     session.user.username = token.username;
// //     session.user.email = token.email;
// //     return session;
// //   },
// // }
// // })

// export {authOptions as  GET , authOptions as POST}