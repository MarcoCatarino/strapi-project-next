import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { STRAPI_API_URL } from "./lib/strapi";

const protectedRoutes = ["/dashboard"];

function checkIsProtectedRoute(path: string) {
  return protectedRoutes.includes(path);
}

export async function proxy(request: NextRequest) {
  const currentPath = request.nextUrl.pathname;

  const isProtectedRoute = checkIsProtectedRoute(currentPath);

  if (!isProtectedRoute) return NextResponse.next();

  //   Ruta Protegida -> Verificar usuario esta auth
  try {
    //* Validate user has token  JWT
    const cookieStore = await cookies();
    const jwt = cookieStore.get("jwt")?.value;

    if (!jwt) {
      return NextResponse.redirect(new URL("/signin", request.url));
    }

    //* Validate user exist in BD
    //* Validate user is ACTIVE (states: blocked, unblocked)
    const response = await fetch(`${STRAPI_API_URL}/api/users/me`, {
      headers: {
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
      },
    });

    const userResponse = await response.json();
    console.log(userResponse);

    if (!userResponse) {
      return NextResponse.redirect(new URL("/signin", request.url));
    }

    return NextResponse.next();
  } catch (error) {
    console.error("Error verifying user authentication", error);
    return NextResponse.redirect(new URL("/signin", request.url));
  }
}

//? URLs we don't need to re-validate
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
    "/dashboard",
    "/dashboard/:path*",
  ],
};
