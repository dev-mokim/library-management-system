"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/providers/app-providers";
import { UserRole } from "@/types";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { AuthCard } from "./auth-card";

const loginSchema = z.object({
  email: z.string().email("Enter a valid institute email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["student", "librarian", "admin"]),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm() {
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
    <AuthCard
      eyebrow="Member Access"
      title="Welcome back"
      description="Sign in to manage borrow requests, due dates, and catalog records."
    >
      <form data-aos="fade-up" data-aos-delay={100} onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        <FormField
          label="Email Address"
          error={errors.email?.message}
          controlClassName="mt-1.5"
        >
          {({ className }) => <Input {...register("email")} className={className} />}
        </FormField>

        <FormField
          label="Password"
          error={errors.password?.message}
          controlClassName="mt-1.5"
        >
          {({ className }) => (
            <Input type="password" {...register("password")} className={className} />
          )}
        </FormField>

        <div data-aos="fade-up" data-aos-delay={200}>
          <FormField
            label="Portal Role"
            controlClassName="mt-1.5 h-11 w-full rounded-lg border border-base-border bg-base-surface px-3.5 text-sm text-ink"
          >
            {({ className }) => (
              <select {...register("role")} className={className}>
                <option value="student">Student</option>
                <option value="librarian">Librarian</option>
                <option value="admin">Administrator</option>
              </select>
            )}
          </FormField>
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full">
          Sign in to LibraryHub
        </Button>
      </form>

      <div data-aos="fade-up" data-aos-delay={200} className="mt-6 border-t border-base-border pt-5">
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
        <Link href="/register" className="font-semibold text-primary-text hover:underline">
          Create an account
        </Link>
      </p>
    </AuthCard>
  );
}
