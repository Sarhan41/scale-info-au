import { rewrite } from '@vercel/functions';

export const config = {
  matcher: '/',
};

export default function middleware(request: Request) {
  return rewrite(new URL('/variation-a', request.url));
}
