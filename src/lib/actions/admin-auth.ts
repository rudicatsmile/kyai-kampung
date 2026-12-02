"use server";

import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";
import { loginSchema, type LoginInput } from "@/lib/validations/admin";

export async function adminLoginAction(
  input: LoginInput
): Promise<{ ok: boolean; error?: string }> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Isian login tidak valid.",
    };
  }

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    });
    return { ok: true };
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        ok: false,
        error: "Email atau kata sandi pengelola tidak sesuai.",
      };
    }
    return {
      ok: false,
      error: "Gagal masuk. Silakan coba lagi.",
    };
  }
}

export async function adminLogoutAction() {
  await signOut({ redirectTo: "/admin/login" });
}
