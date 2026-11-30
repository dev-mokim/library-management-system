"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/providers/app-providers";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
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
      <form data-aos="fade-up" data-aos-delay={100} onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        <FormField label="Full Name" error={errors.name?.message}>
          {({ className }) => (
            <Input
              {...register("name")}
              placeholder="e.g. Md. Abdul Mokim"
              className={className}
            />
          )}
        </FormField>

        <div data-aos="fade-up" data-aos-delay={200} className="grid grid-cols-2 gap-3">
          <FormField label="Board Roll" error={errors.studentId?.message}>
            {({ className }) => (
              <Input {...register("studentId")} placeholder="802810" className={className} />
            )}
          </FormField>
          <FormField label="Department">
            {({ className }) => <Input {...register("department")} className={className} />}
          </FormField>
        </div>

        <FormField label="Email Address" error={errors.email?.message}>
          {({ className }) => (
            <Input
              {...register("email")}
              placeholder="student@dpi.edu.bd"
              className={className}
            />
          )}
        </FormField>

        <FormField label="Password" error={errors.password?.message}>
          {({ className }) => (
            <Input type="password" {...register("password")} className={className} />
          )}
        </FormField>

        <Button type="submit" variant="primary" size="lg" className="w-full">
          Complete Registration
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-muted">
        Already registered?{" "}
        <Link href="/login" className="font-semibold text-primary-text hover:underline">
          Sign in
        </Link>
      </p>
    </AuthCard>
  );
}
