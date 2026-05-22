CREATE TYPE "public"."action_type" AS ENUM('view', 'download', 'edit', 'delete', 'upload', 'mark');--> statement-breakpoint
CREATE TYPE "public"."event_severity" AS ENUM('critical', 'high', 'medium', 'low');--> statement-breakpoint
CREATE TYPE "public"."event_status" AS ENUM('pending', 'processing', 'resolved', 'closed');--> statement-breakpoint
CREATE TYPE "public"."sensitivity_level" AS ENUM('high', 'medium', 'low');--> statement-breakpoint
CREATE TYPE "public"."user_role" AS ENUM('admin', 'security_admin', 'user');--> statement-breakpoint
CREATE TABLE "access_logs" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"asset_id" integer,
	"action_type" "action_type" NOT NULL,
	"ip_address" varchar(45),
	"user_agent" text,
	"metadata" text,
	"timestamp" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "assets" (
	"id" serial PRIMARY KEY NOT NULL,
	"file_name" varchar(255) NOT NULL,
	"category" varchar(100),
	"sensitivity_level" "sensitivity_level" DEFAULT 'low',
	"department" varchar(100),
	"owner_id" text,
	"description" text,
	"file_size" integer,
	"file_path" text,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "security_events" (
	"id" serial PRIMARY KEY NOT NULL,
	"event_type" varchar(100) NOT NULL,
	"severity_level" "event_severity" NOT NULL,
	"status" "event_status" DEFAULT 'pending',
	"title" varchar(255) NOT NULL,
	"description" text,
	"resolution_note" text,
	"created_by" text,
	"resolved_by" text,
	"resolved_at" timestamp,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "user_profiles" (
	"user_id" text PRIMARY KEY NOT NULL,
	"role" "user_role" DEFAULT 'user',
	"department" varchar(100),
	"avatar" text,
	"phone" varchar(20),
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
DROP TABLE "users" CASCADE;--> statement-breakpoint
ALTER TABLE "access_logs" ADD CONSTRAINT "access_logs_asset_id_assets_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."assets"("id") ON DELETE no action ON UPDATE no action;