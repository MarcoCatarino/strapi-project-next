//* Este console.log no lo veremos reflejados en el front end, ya que al usar `use server` le estamos inidcando que esta accion se realize desde el servidor.

"use server";

import { z } from "zod";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { SignupFormSchema, type FormState } from "@/validations/auth";
import { registerUserService } from "@/lib/strapi";

const cookieConfig = {
  maxAge: 60 * 60 * 24 * 7, // 1 week
  path: "/",
  httpOnly: true, // Only accessible by server
  domain: process.env.HOST ?? "localhost",
  secure: process.env.NODE_ENV === "production",
};

export async function registerUserAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  console.log("Hello from Register User Action");

  const fields = {
    username: formData.get("username") as string,
    password: formData.get("password") as string,
    email: formData.get("email") as string,
  };

  const validateFields = SignupFormSchema.safeParse(fields);

  if (!validateFields.success) {
    const flattenedErrors = z.flattenError(validateFields.error);
    console.log("Validation Errors: ", flattenedErrors.fieldErrors);

    return {
      success: false,
      message: "Validation Error",
      strapiErrors: null,
      zodErrors: flattenedErrors.fieldErrors,
      data: {
        ...prevState.data,
        ...fields,
      },
    };
  }

  const response = await registerUserService(validateFields.data);

  if (!response || response.error) {
    return {
      success: false,
      message: "Registration error",
      strapiErrors: response.error,
      zodErrors: null,
      data: fields,
    };
  }

  const cookieStore = await cookies();
  cookieStore.set("jwt", response.jwt, cookieConfig);
  redirect("/dashboard");
}
