"use client";

import { Lock } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { redirect, useSearchParams } from "next/navigation";
import { resetPassword } from "@/lib/auth-client";
import { toast } from "react-toastify";

const inputClassName =
  "h-9 rounded-md border-neutral-200 bg-[#f8fafc] pl-9 text-sm shadow-none placeholder:text-neutral-400";

const ResetPasswordForm = () => {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const handleNewPassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!token) {
      toast.error("Invalid or missing password reset token.");
      return;
    }

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries()) as Record<
      string,
      string
    >;

    const { data: resData, error } = await resetPassword({
      newPassword: data.password,
      token,
    });
    console.log(resData);

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Password reset successfully!");
      redirect('/sign-in')
    }
  };
  return (
    <section className="bg-[#f8fafc] px-4 py-12 sm:py-16">
      <div className="mx-auto w-full max-w-md">
        <h1 className="text-center text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          Reset Password
        </h1>
        <p className="mt-2 text-center text-xs text-neutral-500 sm:text-sm">
          Set a new password for your account
        </p>

        <form
          onSubmit={handleNewPassword}
          className="mt-8 rounded-sm border border-neutral-200 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
        >
          <FieldGroup className="gap-4">
            <Field className="gap-1.5">
              <FieldLabel
                htmlFor="password"
                className="text-xs font-semibold text-neutral-800"
              >
                New Password
              </FieldLabel>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-400"
                  aria-hidden="true"
                />
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Enter your new password"
                  required
                  className={inputClassName}
                />
              </div>
              <p className="mt-0.5 text-[11px] text-neutral-500">
                Use at least 8 characters for a stronger password.
              </p>
            </Field>

            <Field className="gap-1.5">
              <FieldLabel
                htmlFor="confirm-password"
                className="text-xs font-semibold text-neutral-800"
              >
                Confirm Password
              </FieldLabel>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-400"
                  aria-hidden="true"
                />
                <Input
                  id="confirm-password"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Confirm your new password"
                  required
                  className={inputClassName}
                />
              </div>
            </Field>
          </FieldGroup>

          <Button
            type="submit"
            className="mt-5 h-9 w-full rounded-md bg-[#15A1BF] text-xs font-medium text-white hover:bg-[#1290ab]"
          >
            Reset Password
          </Button>

          <p className="mt-6 text-center text-xs text-neutral-500">
            Remember your password?{" "}
            <Link
              href="/sign-in"
              className="font-medium text-[#15A1BF] transition-colors hover:text-[#1290ab] hover:underline"
            >
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default ResetPasswordForm;
