import { createAuthClient } from "better-auth/react";

// no baseURL: it uses the current site, and /api is proxied to the Express server
export const authClient = createAuthClient();
