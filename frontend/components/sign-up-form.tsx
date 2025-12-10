"use client";

import { useActionState } from "react";
import Link from "next/link";

import { actions } from "@/actions";

import {
  CardTitle,
  CardDescription,
  CardHeader,
  CardContent,
  CardFooter,
  Card,
} from "./ui/card";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

import { type FormState } from "@/validations/auth";
import { FormError } from "./form-error";

const styles = {
  container: "w-full max-w-md",
  header: "space-y-1",
  title: "text-3xl font-bold text-pink-500",
  content: "space-y-4",
  fieldGroup: "space-y-2",
  footer: "flex flex-col",
  button: "w-full",
  propmt: "mt-4 text-center text-sm",
  link: "ml-2 text-pink-500",
};

const INITIAL_STATE: FormState = {
  success: false,
  message: undefined,
  strapiErrors: null,
  zodErrors: null,
  data: {
    username: "",
    password: "",
    email: "",
  },
};

export function SignupForm() {
  const [formState, formAction] = useActionState(
    actions.auth.registerUserAction,
    INITIAL_STATE
  );

  console.log(formState);

  return (
    <div className={styles.container}>
      <form action={formAction}>
        <Card>
          <CardHeader className={styles.header}>
            <CardTitle className={styles.title}>Sign Up</CardTitle>
            <CardDescription>
              Enter your details to create your account
            </CardDescription>
          </CardHeader>

          <CardContent className={styles.content}>
            <div className={styles.fieldGroup}>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                name="username"
                type="text"
                placeholder="Username"
                defaultValue={formState.data?.username ?? ""}
              />
              <FormError error={formState.zodErrors?.username} />
            </div>

            <div className={styles.fieldGroup}>
              <Label htmlFor="email">Emal</Label>
              <Input
                id="email"
                name="email"
                type="text"
                placeholder="name@example.com"
                defaultValue={formState.data?.email ?? ""}
              />
              <FormError error={formState.zodErrors?.email} />
            </div>

            <div className={styles.fieldGroup}>
              <Label htmlFor="email">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Password"
                defaultValue={formState.data?.password ?? ""}
              />
              <FormError error={formState.zodErrors?.password} />
            </div>
          </CardContent>

          <CardFooter className={styles.footer}>
            <Button className={styles.button}>Sign Up</Button>

            {formState.strapiErrors && (
              <p className="text-pink-500 text-xs italic mt-1 py-2">
                {formState.strapiErrors.message}
              </p>
            )}
          </CardFooter>
        </Card>

        <div className={styles.propmt}>
          Have an acoount?
          <Link className={styles.link} href="signin">
            Sign In
          </Link>
        </div>
      </form>
    </div>
  );
}
