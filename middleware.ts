import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: [
    "/",
    "/(en|zh|zh-hant|zh-hk|zh-tw|es|fr|ar|pt|ja|ru|de|ko|it|nl|pl|hi|id|th|tr|vi)/:path*",
    "/((?!privacy-policy|terms-of-service|api/|_next|_vercel|.*\\..*).*)",
  ],
};
