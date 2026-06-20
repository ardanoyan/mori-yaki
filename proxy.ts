import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Next 16 renamed the `middleware` convention to `proxy`. next-intl's
// middleware factory is request->response compatible, exported as default.
export default createMiddleware(routing);

export const config = {
  // Run on everything except API, Next internals, and files with an extension.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
