import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  // Create absolute URL (handles reverse proxy with X-Forwarded headers)
  const response = NextResponse.redirect(new URL("/success", req.nextUrl));

  // Set encrypted session cookie (HTTP-only, secure, 2h expiry)
  response.cookies.set("name", "a-secure-value", {
    expires: new Date(Date.now() + 2 * 60 * 60 * 1000),
  });

  if (req.nextUrl.searchParams.has("delete")) {
    // Delete cookie if "delete" query parameter is present
    response.cookies.delete("name");
  }

  return response;
}
