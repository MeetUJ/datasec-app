import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

// 从环境变量获取数据库连接字符串
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL is not defined in environment variables');
}

// 创建 Neon SQL 客户端
export const sql = neon(databaseUrl);

// 创建 Drizzle ORM 实例（包含 schema）
export const db = drizzle(sql, { schema });

/**
 * 测试数据库连接
 * @returns 返回连接状态和数据库信息
 */
export async function testConnection() {
  try {
    // 执行一个简单的查询来测试连接
    const result = await sql`SELECT 
      version() as db_version,
      current_database() as database_name,
      current_user as current_user,
      now() as current_time`;
    
    return {
      success: true,
      message: 'Database connection successful',
      data: result[0],
    };
  } catch (error) {
    console.error('Database connection failed:', error);
    return {
      success: false,
      message: 'Database connection failed',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
