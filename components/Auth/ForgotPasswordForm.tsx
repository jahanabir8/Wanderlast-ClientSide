"use client";

import { Mail } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { requestPasswordReset } from "@/lib/auth-client";

const inputClassName =
  "h-9 rounded-md border-neutral-200 bg-[#f8fafc] pl-9 text-sm shadow-none placeholder:text-neutral-400";

const ForgotPasswordForm = () => {
  const handleForgetPass =async(e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()

    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData.entries()) as Record<string, string>;
    console.log(data);

    const {data:resData, error} = await requestPasswordReset({
      email: data.email,
      redirectTo: "/reset-password"
    })
  }
  return (
    <section className="bg-[#f8fafc] px-4 py-12 sm:py-16">
      <div className="mx-auto w-full max-w-md">
        <h1 className="text-center text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          Forgot Password
        </h1>
        <p className="mt-2 text-center text-xs text-neutral-500 sm:text-sm">
          Enter your email and we&apos;ll send you a link to reset your
          password
        </p>

        <form
          onSubmit={handleForgetPass}
          className="mt-8 rounded-sm border border-neutral-200 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
        >
          <FieldGroup className="gap-4">
            <Field className="gap-1.5">
              <FieldLabel
                htmlFor="email"
                className="text-xs font-semibold text-neutral-800"
              >
                Email Address
              </FieldLabel>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-400"
                  aria-hidden="true"
                />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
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
            Send Reset Link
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

export default ForgotPasswordForm;
