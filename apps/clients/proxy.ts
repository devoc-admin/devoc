import { createAuthProxy } from "@dev-oc/auth/proxy";

export const proxy = createAuthProxy({
  homePath: "/",
  loginPath: "/login",
});

export const config = {
  // 🌍 /preview/* is public: client mockups are shared without an account
  matcher: ["/((?!api|_next/static|_next/image|icon.svg|preview/).*)"],
};
