"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Loader2, Lock } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { adminLoginAction } from "@/lib/actions/admin-auth";
import { loginSchema, type LoginInput } from "@/lib/validations/admin";

export default function AdminLoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [loginError, setLoginError] = React.useState<string | null>(null);

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: LoginInput) {
    setLoginError(null);
    const result = await adminLoginAction(values);
    if (!result.ok) {
      setLoginError(result.error ?? "Email atau kata sandi tidak sesuai.");
      return;
    }

    toast({
      variant: "success",
      title: "Berhasil masuk",
      description: "Membuka panel pengelola Kyai Kampung.",
    });
    router.push("/admin/jadwal");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Lock className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-heading-2 font-bold text-foreground">
            Login Pengelola
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Masuk untuk mengelola konten website Kyai Kampung
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Masuk Akun Pengelola</CardTitle>
            <CardDescription>
              Gunakan email dan kata sandi pengelola yang terdaftar.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                noValidate
                className="space-y-4"
              >
                {loginError ? (
                  <div
                    role="alert"
                    aria-live="polite"
                    className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{loginError}</span>
                  </div>
                ) : null}

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          autoComplete="email"
                          placeholder="admin@kyaikampung.id"
                          disabled={isSubmitting}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Kata Sandi</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          autoComplete="current-password"
                          placeholder="Kata sandi pengelola"
                          disabled={isSubmitting}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Memproses...</span>
                    </>
                  ) : (
                    "Masuk ke Panel Pengelola"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-sm font-medium text-primary hover:underline"
          >
            Kembali ke halaman publik
          </Link>
        </div>
      </div>
    </div>
  );
}
