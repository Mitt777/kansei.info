import { NextResponse, type NextRequest } from 'next/server'
import { PUBLIC_MODE } from './app/press/config'

export function middleware(_request: NextRequest) {
  if (!PUBLIC_MODE) {
    return new NextResponse('Not Found', {
      status: 404,
      headers: { 'X-Robots-Tag': 'noindex, nofollow, noarchive' },
    })
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/press/releases/:path*', '/press/kansei-research-press-kit.zip'],
}
