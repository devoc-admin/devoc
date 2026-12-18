import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { auth } from "@/lib/auth/auth";

export const getCurrentUser = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/login");
  }

  return session.user;
});

export const requireAdmin = cache(async () => {
  const user = await getCurrentUser();

  // 🔒 Hide admin-only routes from non-admins
  if (user.type !== "admin") {
    notFound();
  }

  return user;
});
