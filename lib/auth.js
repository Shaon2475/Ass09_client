import { betterAuth } from 'better-auth';
import { createAuthMiddleware, APIError } from 'better-auth/api';
import { jwt } from 'better-auth/plugins';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { MongoClient, ObjectId } from 'mongodb';
const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db(process.env.DB_NAME || 'pixelmart');
export const auth = betterAuth({
  database: mongodbAdapter(db),
  plugins: [jwt()], // issues JWTs verified by Express via JWKS
  // Blocked users can't start a session at all (email or Google): clear message at login
  databaseHooks: { session: { create: { before: async (session) => {
    let u = null; try { u = await db.collection('user').findOne({ _id: new ObjectId(session.userId) }); } catch {}
    if (u?.status === 'blocked') throw new APIError('FORBIDDEN', { message: 'Your account has been blocked by an administrator.' });
  } } } },
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  hooks: { before: createAuthMiddleware(async (ctx) => {
    if (ctx.path === '/sign-up/email') { const p = ctx.body?.password || '';
      if (!/[A-Z]/.test(p) || !/[a-z]/.test(p)) throw new APIError('BAD_REQUEST', { message: 'Password needs an uppercase and a lowercase letter' }); }
  }) },
  socialProviders: { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } },
  // input:false => users can never set role/status themselves
  user: { additionalFields: { role: { type: 'string', defaultValue: 'buyer', input: false }, status: { type: 'string', defaultValue: 'active', input: false } } },
});
