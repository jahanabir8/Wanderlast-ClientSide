"use client";

import { Lock, Mail } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signIn } from "@/lib/auth-client";

const inputClassName =
  "h-9 rounded-md border-neutral-200 bg-[#f8fafc] pl-9 text-sm shadow-none placeholder:text-neutral-400";

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.57 5.57 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.27 14.29A7.2 7.2 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
    />
  </svg>
);

const SignInForm = () => {
  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget);
    // const data: Record<string, string> = Object.fromEntries(formData.entries());
    const data = Object.fromEntries(formData.entries()) as Record<string, string>;
    console.log(data);
    
    const { data: resData, error } = await signIn.email({
      email: data.email,
      password: data.password,
      callbackURL: '/'
    });

    console.log('After signin ', resData, error);


  };
  return (
    <section className="bg-[#f8fafc] px-4 py-12 sm:py-16">
      <div className="mx-auto w-full max-w-md">
        <h1 className="text-center text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          Welcome Back
        </h1>
        <p className="mt-2 text-center text-xs text-neutral-500 sm:text-sm">
          Resume your adventure with Wanderlust
        </p>

        <form
          onSubmit={handleSignIn}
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
              
            <Field className="gap-1.5">
              <FieldLabel
                htmlFor="password"
                className="text-xs font-semibold text-neutral-800"
              >
                Password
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
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  required
                  className={inputClassName}
                />
              </div>
            </Field>
          </FieldGroup>

          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Checkbox id="remember-me" name="rememberMe" />
              <Label
                htmlFor="remember-me"
                className="cursor-pointer text-xs font-normal text-neutral-600"
              >
                Remember me
              </Label>
            </div>

            <Link
              href="/forgot-password"
              className="text-xs font-medium text-[#15A1BF] transition-colors hover:text-[#1290ab] hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            className="mt-4 h-9 w-full rounded-md bg-[#15A1BF] text-xs font-medium text-white hover:bg-[#1290ab]"
          >
            Sign In
          </Button>

          <div className="mt-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-neutral-200" aria-hidden="true" />
            <span className="text-xs text-neutral-500">Or continue with</span>
            <span className="h-px flex-1 bg-neutral-200" aria-hidden="true" />
          </div>

          <Button
            type="button"
            variant="outline"
            className="mt-4 h-10 w-full gap-2.5 rounded-sm border-neutral-200 text-xs font-medium text-neutral-800 hover:bg-neutral-50"
          >
            <GoogleIcon />
            Sign Up With Google
          </Button>

          <p className="mt-6 text-center text-xs text-neutral-500">
            Don&apos;t have an account?{" "}
            <Link
              href="/sign-up"
              className="font-medium text-[#15A1BF] transition-colors hover:text-[#1290ab] hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default SignInForm;
