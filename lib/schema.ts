import { pgTable, serial, text, varchar, timestamp, boolean } from 'drizzle-orm/pg-core';

/**
 * 用户表示例
 * 展示如何使用 Drizzle ORM 定义表结构
 */
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  role: varchar('role', { length: 50 }).default('user'),
  active: boolean('active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// 导出类型，方便 TypeScript 使用
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
