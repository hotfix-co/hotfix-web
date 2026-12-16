import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: [
    "/",
    "/(hr|en)/:path*",
    // `opengraph-image` is a root metadata route without a file extension, so
    // it must be excluded by name. Otherwise it is rewritten to a localized
    // path that doesn't exist, and every page's og:image returns 404.
    "/((?!api|_next|_vercel|opengraph-image|.*\\..*).*)",
  ],
};
