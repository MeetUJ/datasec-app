import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/permissions';

/**
 * 获取当前登录用户信息
 */
export async function GET() {
  const user = await getCurrentUser();
  
  if (!user) {
    return new NextResponse('Unauthorized', { status: 401 });
  }
  
  return NextResponse.json(user);
}
