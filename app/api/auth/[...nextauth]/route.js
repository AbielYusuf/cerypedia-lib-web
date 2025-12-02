import { getUserbyEmail } from "@/app/lib/actions"
import { compare } from "bcryptjs"
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"


export const authOptions = {
    pages: {
      signIn: "/login-page"
},  

    providers: [
  CredentialsProvider({
    async authorize(credentials, req) {  
        // 1. unboxing data credentials
        const email = credentials.email
        const password = credentials.password

        // 2. mencari user berdasarkan email
        const user = await getUserbyEmail(email)

        if (!user) return null

        // 3. mengcompare password
        const isValid = await compare(password, user.password)

        if (!isValid) return null
        // 4. simpan data user ke session 
        return {
            id      : user.id,
            name    : user.username,
            email   : user.email,
            role    : user.role,
            pfp     : user.pfp,
        }
      }
  })
],
    callbacks: {
    async jwt({ token,  user }) {
        if (user) {
            token.id = user.id;
            token.role = user.role;
            token.pfp = user.pfp;
            token.name = user.name;
            token.email = user.email;
        }
        return token;
    },
    async session({ session, token }) {
        session.accessToken = token.accessToken;
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.pfp = token.pfp;
        session.user.name = token.name; 
        session.user.email = token.email;
        
        return session;
    }
}

}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }