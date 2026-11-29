"use client";

import { Lock, Mail, User } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { signUp } from "@/lib/auth-client";
import { redirect } from "next/navigation";
import { toast } from "react-toastify";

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

const SignUpForm = () => {
  const [errorMessage, setError] = useState("");

  // const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   setError("");

  //   const formData = new FormData(e.currentTarget);

  //   const data = Object.fromEntries(formData.entries()) as {
  //     name: string;
  //     email: string;
  //     password: string;
  //     confirmPassword: string;
  //   };

  //   if (data.password.length < 8) {
  //     setError("Password must be at least 8 characters long.");
  //     return;
  //   }

  //   if (data.password !== data.confirmPassword) {
  //     setError("Passwords do not match.");
  //     return;
  //   }

  //   const { data: resData, error } = await signUp.email({
  //     name: data.name,
  //     email: data.email,
  //     password: data.password,
  //   });

  //   if (resData) {
  //     redirect("/signin");
  //   } else {
  //     setError(error?.message ?? "Something went wrong. Please try again.");
  //   }
  // };
  
  const handleSignUp = async(e: React.FormEvent<HTMLFormElement>) =>{
    e.preventDefault()

    // const formData = new FormData(e.currentTarget);
    // const data = Object.fromEntries(formData.entries())  as Record<string, string>;
    // as {name: string, email: string, password: string, confirmPassword: string}

    const formData = new FormData(e.currentTarget);
    const data: Record<string, string> = Object.fromEntries(formData.entries());

    if(data.password !== data.confirmPassword){
      toast.error('Password not matching')
      return ;
    }
      // const 
      const {data: resData, error} = await signUp.email({
        name: data.name,
        email: data.email,
        password: data.password,
        // confirmPassword: data.confirmPassword,
        callbackURL: '/sign-in'
      })
      console.log('After form submit ', resData, error);

    
  }
  return (
    <section className="bg-[#f8fafc] px-4 py-12 sm:py-16">
      <div className="mx-auto w-full max-w-md">
        <h1 className="text-center font-serif text-3xl font-normal tracking-tight text-neutral-900 sm:text-4xl">
          Create Account
        </h1>
        <p className="mt-2 text-center text-xs text-neutral-500 sm:text-sm">
          Start your adventure with Wanderlust
        </p>

        <form
          onSubmit={handleSignUp}
          className="mt-8 rounded-sm border border-neutral-200 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
        >
          <FieldGroup className="gap-4">
            <Field className="gap-1.5">
              <FieldLabel
                htmlFor="full-name"
                className="text-xs font-semibold text-neutral-800"
              >
                Full Name
              </FieldLabel>
              <div className="relative">
                <User
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-400"
                  aria-hidden="true"
                />
                <Input
                  id="full-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your name"
                  required
                  className={inputClassName}
                />
              </div>
            </Field>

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
                  autoComplete="new-password"
                  placeholder="Create a password"
                  required
                  className={inputClassName}
                />
              </div>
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
                  placeholder="Confirm your password"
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
            Create Account
          </Button>

          {errorMessage && (
            <p className="mt-3 text-center text-xs text-red-600" role="alert">
              {errorMessage}
            </p>
          )}

          <div className="mt-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-neutral-200" aria-hidden="true" />
            <span className="text-xs text-neutral-500">Or sign up with</span>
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
            Already have an account?{" "}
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

export default SignUpForm;
