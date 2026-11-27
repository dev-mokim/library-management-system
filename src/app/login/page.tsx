"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/providers/app-providers";
import { UserRole } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const loginSchema = z.object({
  email: z.string().email("Enter a valid institute email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["student", "librarian", "admin"]),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { loginAsRole } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "mokim.cst@dpi.edu.bd",
      password: "password123",
      role: "student",
    },
  });

  const redirectByRole = (role: UserRole) => {
    loginAsRole(role);
    router.push(role === "admin" ? "/admin" : role === "librarian" ? "/librarian" : "/student");
  };

  const onSubmit = (values: LoginFormValues) => {
    redirectByRole(values.role);
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-4 py-12">
      <div className="rounded-2xl border border-base-border bg-base-surface p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Member Access
        </p>
        <h1 className="mt-1 font-serif text-3xl font-bold text-ink">
          Welcome back
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Sign in to manage borrow requests, due dates, and catalog records.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-ink">
              Email Address
            </label>
            <Input {...register("email")} className="mt-1.5" />
            {errors.email && <p className="mt-1 text-xs text-primary">{errors.email.message}</p>}
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-ink">
              Password
            </label>
            <Input type="password" {...register("password")} className="mt-1.5" />
            {errors.password && <p className="mt-1 text-xs text-primary">{errors.password.message}</p>}
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-ink">
              Portal Role
            </label>
            <select
              {...register("role")}
              className="mt-1.5 h-11 w-full rounded-lg border border-base-border bg-base-surface px-3.5 text-sm text-ink"
            >
              <option value="student">Student</option>
              <option value="librarian">Librarian</option>
              <option value="admin">Administrator</option>
            </select>
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full">
            Sign in to LibraryHub
          </Button>
        </form>

        <div className="mt-6 border-t border-base-border pt-5">
          <p className="text-xs font-medium text-ink-muted text-center">
            Quick Demo Access (Presentation Mode)
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => redirectByRole("student")}>
              Student
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => redirectByRole("librarian")}>
              Librarian
            </Button>
            <Button type="button" variant="accent" size="sm" onClick={() => redirectByRole("admin")}>
              Admin
            </Button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-ink-muted">
          New student?{" "}
          <Link href="/register" className="font-semibold text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
