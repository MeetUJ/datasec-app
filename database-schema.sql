-- DataSec App database initialization script
-- Target database: PostgreSQL / Neon PostgreSQL
-- Source of truth: lib/schema.ts and current API access patterns

BEGIN;

-- ============================================================
-- Enum types
-- ============================================================

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'sensitivity_level') THEN
    CREATE TYPE sensitivity_level AS ENUM ('high', 'medium', 'low');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'action_type') THEN
    CREATE TYPE action_type AS ENUM ('view', 'download', 'edit', 'delete', 'upload', 'mark');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'event_status') THEN
    CREATE TYPE event_status AS ENUM ('pending', 'processing', 'resolved', 'closed');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'event_severity') THEN
    CREATE TYPE event_severity AS ENUM ('critical', 'high', 'medium', 'low');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
    CREATE TYPE user_role AS ENUM ('admin', 'security_admin', 'user');
  END IF;
END;
$$;

-- ============================================================
-- Better Auth tables
-- ============================================================

CREATE TABLE IF NOT EXISTS users (
  id text PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  username varchar(50),
  email_verified boolean DEFAULT false,
  image text,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now(),
  CONSTRAINT users_email_unique UNIQUE (email),
  CONSTRAINT users_username_unique UNIQUE (username)
);

COMMENT ON TABLE users IS 'Better Auth user table.';
COMMENT ON COLUMN users.username IS 'Login username used by the Better Auth username plugin.';

CREATE TABLE IF NOT EXISTS sessions (
  id text PRIMARY KEY,
  expires_at timestamp NOT NULL,
  token text NOT NULL,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now(),
  ip_address text,
  user_agent text,
  user_id text NOT NULL,
  CONSTRAINT sessions_token_unique UNIQUE (token),
  CONSTRAINT sessions_user_id_users_id_fk
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE ON UPDATE CASCADE
);

COMMENT ON TABLE sessions IS 'Better Auth session table.';

CREATE TABLE IF NOT EXISTS accounts (
  id text PRIMARY KEY,
  account_id text NOT NULL,
  provider_id text NOT NULL,
  user_id text NOT NULL,
  access_token text,
  refresh_token text,
  id_token text,
  access_token_expires_at timestamp,
  refresh_token_expires_at timestamp,
  scope text,
  password text,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now(),
  CONSTRAINT accounts_user_id_users_id_fk
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE ON UPDATE CASCADE
);

COMMENT ON TABLE accounts IS 'Better Auth account table, including email/password and OAuth providers.';
COMMENT ON COLUMN accounts.password IS 'Password hash stored by Better Auth for email/password login.';

CREATE TABLE IF NOT EXISTS verifications (
  id text PRIMARY KEY,
  identifier text NOT NULL,
  value text NOT NULL,
  expires_at timestamp NOT NULL,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now()
);

COMMENT ON TABLE verifications IS 'Better Auth verification token table.';

-- ============================================================
-- Business tables
-- ============================================================

CREATE TABLE IF NOT EXISTS user_profiles (
  user_id text PRIMARY KEY,
  role user_role DEFAULT 'user',
  department varchar(100),
  avatar text,
  phone varchar(20),
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now(),
  CONSTRAINT user_profiles_user_id_users_id_fk
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE ON UPDATE CASCADE
);

COMMENT ON TABLE user_profiles IS 'Business profile extension for Better Auth users.';
COMMENT ON COLUMN user_profiles.role IS 'RBAC role: admin, security_admin, or user.';
COMMENT ON COLUMN user_profiles.department IS 'Department used by user management and asset filtering.';

CREATE TABLE IF NOT EXISTS assets (
  id serial PRIMARY KEY,
  file_name varchar(255) NOT NULL,
  category varchar(100),
  sensitivity_level sensitivity_level DEFAULT 'low',
  department varchar(100),
  owner_id text,
  description text,
  file_size integer,
  file_path text,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now(),
  CONSTRAINT assets_file_size_non_negative_chk
    CHECK (file_size IS NULL OR file_size >= 0),
  CONSTRAINT assets_owner_id_users_id_fk
    FOREIGN KEY (owner_id) REFERENCES users(id)
    ON DELETE SET NULL ON UPDATE CASCADE
);

COMMENT ON TABLE assets IS 'Enterprise data assets with category, owner, department, and sensitivity metadata.';
COMMENT ON COLUMN assets.file_size IS 'File size in bytes.';
COMMENT ON COLUMN assets.file_path IS 'Logical or storage path for the uploaded file.';

CREATE TABLE IF NOT EXISTS access_logs (
  id serial PRIMARY KEY,
  user_id text NOT NULL,
  asset_id integer,
  action_type action_type NOT NULL,
  ip_address varchar(45),
  user_agent text,
  metadata text,
  "timestamp" timestamp DEFAULT now(),
  CONSTRAINT access_logs_user_id_users_id_fk
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT access_logs_asset_id_assets_id_fk
    FOREIGN KEY (asset_id) REFERENCES assets(id)
    ON DELETE SET NULL ON UPDATE CASCADE
);

COMMENT ON TABLE access_logs IS 'Audit log for user operations on data assets.';
COMMENT ON COLUMN access_logs.metadata IS 'JSON string for operation-specific details.';
COMMENT ON COLUMN access_logs."timestamp" IS 'Operation time.';

CREATE TABLE IF NOT EXISTS security_events (
  id serial PRIMARY KEY,
  event_type varchar(100) NOT NULL,
  severity_level event_severity NOT NULL,
  status event_status DEFAULT 'pending',
  title varchar(255) NOT NULL,
  description text,
  resolution_note text,
  created_by text,
  resolved_by text,
  resolved_at timestamp,
  created_at timestamp DEFAULT now(),
  updated_at timestamp DEFAULT now(),
  CONSTRAINT security_events_created_by_users_id_fk
    FOREIGN KEY (created_by) REFERENCES users(id)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT security_events_resolved_by_users_id_fk
    FOREIGN KEY (resolved_by) REFERENCES users(id)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT security_events_resolved_state_chk
    CHECK (status <> 'resolved' OR resolved_at IS NOT NULL)
);

COMMENT ON TABLE security_events IS 'Security incident tracking and resolution workflow.';
COMMENT ON COLUMN security_events.resolution_note IS 'Resolution note filled during event handling.';

-- ============================================================
-- Indexes for current API query patterns
-- ============================================================

CREATE INDEX IF NOT EXISTS idx_users_created_at
  ON users (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id
  ON sessions (user_id);

CREATE INDEX IF NOT EXISTS idx_sessions_expires_at
  ON sessions (expires_at);

CREATE INDEX IF NOT EXISTS idx_accounts_user_id
  ON accounts (user_id);

CREATE INDEX IF NOT EXISTS idx_accounts_provider_account
  ON accounts (provider_id, account_id);

CREATE INDEX IF NOT EXISTS idx_verifications_identifier
  ON verifications (identifier);

CREATE INDEX IF NOT EXISTS idx_verifications_expires_at
  ON verifications (expires_at);

CREATE INDEX IF NOT EXISTS idx_user_profiles_role
  ON user_profiles (role);

CREATE INDEX IF NOT EXISTS idx_user_profiles_department
  ON user_profiles (department);

CREATE INDEX IF NOT EXISTS idx_user_profiles_created_at
  ON user_profiles (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_assets_owner_id
  ON assets (owner_id);

CREATE INDEX IF NOT EXISTS idx_assets_category
  ON assets (category);

CREATE INDEX IF NOT EXISTS idx_assets_sensitivity_level
  ON assets (sensitivity_level);

CREATE INDEX IF NOT EXISTS idx_assets_department
  ON assets (department);

CREATE INDEX IF NOT EXISTS idx_assets_created_at
  ON assets (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_assets_owner_created_at
  ON assets (owner_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_access_logs_user_id
  ON access_logs (user_id);

CREATE INDEX IF NOT EXISTS idx_access_logs_asset_id
  ON access_logs (asset_id);

CREATE INDEX IF NOT EXISTS idx_access_logs_action_type
  ON access_logs (action_type);

CREATE INDEX IF NOT EXISTS idx_access_logs_timestamp
  ON access_logs ("timestamp" DESC);

CREATE INDEX IF NOT EXISTS idx_access_logs_user_timestamp
  ON access_logs (user_id, "timestamp" DESC);

CREATE INDEX IF NOT EXISTS idx_security_events_status
  ON security_events (status);

CREATE INDEX IF NOT EXISTS idx_security_events_severity_level
  ON security_events (severity_level);

CREATE INDEX IF NOT EXISTS idx_security_events_created_by
  ON security_events (created_by);

CREATE INDEX IF NOT EXISTS idx_security_events_resolved_by
  ON security_events (resolved_by);

CREATE INDEX IF NOT EXISTS idx_security_events_created_at
  ON security_events (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_security_events_status_created_at
  ON security_events (status, created_at DESC);

COMMIT;
