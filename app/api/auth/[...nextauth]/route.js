import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import AppleProvider from 'next-auth/providers/apple';

const handler = NextAuth({
  session: { strategy: 'jwt' },
  providers: [
    CredentialsProvider({
      name: 'Email and password',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email) return null;
        return { id: credentials.email, email: credentials.email, role: 'user' };
      }
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || 'missing-google-id',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'missing-google-secret'
    }),
    AppleProvider({
      clientId: process.env.APPLE_ID || 'missing-apple-id',
      clientSecret: {
        appleId: process.env.APPLE_ID || 'missing-apple-id',
        teamId: process.env.APPLE_TEAM_ID || 'missing-team-id',
        privateKey: (process.env.APPLE_PRIVATE_KEY || 'missing-private-key').replace(/\\n/g, '\n'),
        keyId: process.env.APPLE_KEY_ID || 'missing-key-id'
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = user.role;
      return token;
    },
    async session({ session, token }) {
      session.user.role = token.role || 'user';
      return session;
    }
  }
});

export { handler as GET, handler as POST };
