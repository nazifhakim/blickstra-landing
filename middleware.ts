import { NextRequest, NextResponse } from 'next/server';

// Flag-only cookie (set on .blickstra.com by the app); never validated here.
export function middleware(req: NextRequest) {
  if (req.cookies.get('bs_signed_in')?.value !== '1') return NextResponse.next();
  const res = NextResponse.redirect('https://app.blickstra.com/dashboard', 307);
  res.headers.set('Cache-Control', 'no-store');
  return res;
}

// Home page only: no locale routing exists, so "/" is the only home path.
export const config = { matcher: '/' };
