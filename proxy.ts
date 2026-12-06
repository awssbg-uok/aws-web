import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const hostHeader =
    request.headers.get("x-forwarded-host")?.split(",")[0] ||
    request.headers.get("host") ||
    "";
  const host = hostHeader.toLowerCase().split(":")[0].trim();

  if (host === "aws-uok.com") {
    const destination = `https://www.aws-uok.com${request.nextUrl.pathname}${request.nextUrl.search}`;
    return NextResponse.redirect(destination, 308);
  }

  return NextResponse.next();
}

export default proxy;
