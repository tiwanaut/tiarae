// admin.<domain> serves the admin panel at its root; every other host serves the shop.
import {rewrite} from '@vercel/functions';

export const config = {matcher: '/'};

export default function middleware(request) {
  if ((request.headers.get('host') || '').startsWith('admin.')) return rewrite(new URL('/admin.html', request.url));
}
