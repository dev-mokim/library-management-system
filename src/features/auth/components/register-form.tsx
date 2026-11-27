"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/providers/app-providers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthCard } from "./auth-card";

const registerSchema = z.object({
  name: z.string().min(2, "Full name is required"),
  studentId: z.string().min(4, "Valid Polytechnic Roll / ID is required"),
  department: z.string().min(2, "Department is required"),
  email: z.string().email("Valid email is required"),
  password: z.string().min(6, "Minimum 6 characters"),
});

type RegisterValues = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const router = useRouter();
  const { loginAsRole } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      department: "Computer Science & Technology",
    },
  });

  const onSubmit = () => {
    loginAsRole("student");
    router.push("/student");
  };

  return (
    <AuthCard
      eyebrow="Student Enrollment"
      title="Register Account"
      description="Dinajpur Govt Polytechnic Institute Library Portal"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink">Full Name</label>
          <Input {...register("name")} placeholder="e.g. Md. Abdul Mokim" className="mt-1" />
          {errors.name && <p className="mt-1 text-xs text-primary">{errors.name.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-ink">Board Roll</label>
            <Input {...register("studentId")} placeholder="802810" className="mt-1" />
            {errors.studentId && <p className="mt-1 text-xs text-primary">{errors.studentId.message}</p>}
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-ink">Department</label>
            <Input {...register("department")} className="mt-1" />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink">Email Address</label>
          <Input {...register("email")} placeholder="student@dpi.edu.bd" className="mt-1" />
          {errors.email && <p className="mt-1 text-xs text-primary">{errors.email.message}</p>}
        </div>

        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-ink">Password</label>
          <Input type="password" {...register("password")} className="mt-1" />
          {errors.password && <p className="mt-1 text-xs text-primary">{errors.password.message}</p>}
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full">
          Complete Registration
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-muted">
        Already registered?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </AuthCard>
  );
}
