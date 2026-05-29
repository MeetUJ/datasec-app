import { pgTable, serial, text, varchar, timestamp, boolean, integer, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// ============================================
// Better Auth 表结构
// ============================================

/**
 * 用户表（Better Auth）
 */
export const users = pgTable('users', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  username: varchar('username', { length: 50 }).unique(), // 用户名账号，唯一
  emailVerified: boolean('email_verified').default(false),
  image: text('image'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

/**
 * 会话表（Better Auth）
 */
export const sessions = pgTable('sessions', {
  id: text('id').primaryKey(),
  expiresAt: timestamp('expires_at').notNull(),
  token: text('token').notNull().unique(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
  ipAddress: text('ip_address'),
  userAgent: text('user_agent'),
  userId: text('user_id').notNull().references(() => users.id),
});

/**
 * 账户表（Better Auth - OAuth 等第三方登录）
 */
export const accounts = pgTable('accounts', {
  id: text('id').primaryKey(),
  accountId: text('account_id').notNull(),
  providerId: text('provider_id').notNull(),
  userId: text('user_id').notNull().references(() => users.id),
  accessToken: text('access_token'),
  refreshToken: text('refresh_token'),
  idToken: text('id_token'),
  accessTokenExpiresAt: timestamp('access_token_expires_at'),
  refreshTokenExpiresAt: timestamp('refresh_token_expires_at'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

/**
 * 验证令牌表（Better Auth - 邮箱验证等）
 */
export const verifications = pgTable('verifications', {
  id: text('id').primaryKey(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// ============================================
// 枚举类型定义
// ============================================

/**
 * 敏感等级枚举
 */
export const sensitivityLevel = pgEnum('sensitivity_level', ['high', 'medium', 'low']);

/**
 * 操作类型枚举
 */
export const actionType = pgEnum('action_type', ['view', 'download', 'edit', 'delete', 'upload', 'mark']);

/**
 * 事件状态枚举
 */
export const eventStatus = pgEnum('event_status', ['pending', 'processing', 'resolved', 'closed']);

/**
 * 事件等级枚举
 */
export const eventSeverity = pgEnum('event_severity', ['critical', 'high', 'medium', 'low']);

/**
 * 用户角色枚举
 */
export const userRole = pgEnum('user_role', ['admin', 'security_admin', 'user']);

// ============================================
// 用户相关表
// ============================================

/**
 * 用户档案表（扩展 Better Auth 用户信息）
 * 与 users 表通过 userId 关联
 */
export const userProfiles = pgTable('user_profiles', {
  userId: text('user_id').primaryKey().references(() => users.id), // 关联 users.id
  role: userRole('role').default('user'),
  department: varchar('department', { length: 100 }),
  avatar: text('avatar'),
  phone: varchar('phone', { length: 20 }),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export type UserProfile = typeof userProfiles.$inferSelect;
export type NewUserProfile = typeof userProfiles.$inferInsert;

// ============================================
// 数据资产表
// ============================================

/**
 * 数据资产表
 * 存储企业数据资产信息，支持敏感等级标记
 */
export const assets = pgTable('assets', {
  id: serial('id').primaryKey(),
  fileName: varchar('file_name', { length: 255 }).notNull(),
  category: varchar('category', { length: 100 }),
  sensitivityLevel: sensitivityLevel('sensitivity_level').default('low'),
  department: varchar('department', { length: 100 }),
  ownerId: text('owner_id').references(() => users.id), // 关联 users.id
  description: text('description'),
  fileSize: integer('file_size'), // 文件大小（字节）
  filePath: text('file_path'), // 文件存储路径
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export type Asset = typeof assets.$inferSelect;
export type NewAsset = typeof assets.$inferInsert;

// ============================================
// 访问日志表
// ============================================

/**
 * 访问行为日志表
 * 自动记录用户对数据资产的所有操作
 */
export const accessLogs = pgTable('access_logs', {
  id: serial('id').primaryKey(),
  userId: text('user_id').notNull().references(() => users.id), // 关联 users.id
  assetId: integer('asset_id').references(() => assets.id),
  actionType: actionType('action_type').notNull(),
  ipAddress: varchar('ip_address', { length: 45 }),
  userAgent: text('user_agent'),
  metadata: text('metadata'), // JSON 字符串，存储额外信息
  timestamp: timestamp('timestamp').defaultNow(),
});

export type AccessLog = typeof accessLogs.$inferSelect;
export type NewAccessLog = typeof accessLogs.$inferInsert;

// ============================================
// 安全事件表
// ============================================

/**
 * 安全事件表
 * 记录和跟踪数据安全事件的处理流程
 */
export const securityEvents = pgTable('security_events', {
  id: serial('id').primaryKey(),
  eventType: varchar('event_type', { length: 100 }).notNull(),
  severityLevel: eventSeverity('severity_level').notNull(),
  status: eventStatus('status').default('pending'),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  resolutionNote: text('resolution_note'), // 处置说明
  createdBy: text('created_by').references(() => users.id), // 关联 users.id
  resolvedBy: text('resolved_by').references(() => users.id), // 关联 users.id
  resolvedAt: timestamp('resolved_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export type SecurityEvent = typeof securityEvents.$inferSelect;
export type NewSecurityEvent = typeof securityEvents.$inferInsert;

// ============================================
// 表关系定义
// ============================================

/**
 * 用户关系
 */
export const usersRelations = relations(users, ({ many }) => ({
  sessions: many(sessions),
  accounts: many(accounts),
  userProfiles: many(userProfiles),
  assets: many(assets),
  accessLogs: many(accessLogs),
  createdEvents: many(securityEvents, { relationName: 'createdEvents' }),
  resolvedEvents: many(securityEvents, { relationName: 'resolvedEvents' }),
}));

/**
 * 会话关系
 */
export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, {
    fields: [sessions.userId],
    references: [users.id],
  }),
}));

/**
 * 账户关系
 */
export const accountsRelations = relations(accounts, ({ one }) => ({
  user: one(users, {
    fields: [accounts.userId],
    references: [users.id],
  }),
}));

/**
 * 用户档案关系
 */
export const userProfilesRelations = relations(userProfiles, ({ one }) => ({
  user: one(users, {
    fields: [userProfiles.userId],
    references: [users.id],
  }),
}));

/**
 * 资产关系
 */
export const assetsRelations = relations(assets, ({ many }) => ({
  accessLogs: many(accessLogs),
}));

/**
 * 访问日志关系
 */
export const accessLogsRelations = relations(accessLogs, ({ one }) => ({
  asset: one(assets, {
    fields: [accessLogs.assetId],
    references: [assets.id],
  }),
}));
