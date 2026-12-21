CREATE TABLE "registrations" (
	"id" serial PRIMARY KEY,
	"reference" varchar(20) NOT NULL UNIQUE,
	"plan" varchar(20) NOT NULL,
	"full_name" varchar(120) NOT NULL,
	"gender" varchar(10) NOT NULL,
	"date_of_birth" varchar(10) NOT NULL,
	"height_cm" integer,
	"marital_status" varchar(20) NOT NULL,
	"education" varchar(120) NOT NULL,
	"occupation" varchar(120) NOT NULL,
	"city" varchar(120) NOT NULL,
	"state" varchar(120) NOT NULL,
	"phone" varchar(20) NOT NULL,
	"whatsapp" varchar(20),
	"email" varchar(160),
	"family_contact_name" varchar(120),
	"family_contact_phone" varchar(20),
	"partner_preferences" text,
	"is_muslim" boolean DEFAULT false NOT NULL,
	"consent_confidential" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "registrations_plan_idx" ON "registrations" ("plan");--> statement-breakpoint
CREATE INDEX "registrations_created_idx" ON "registrations" ("created_at");