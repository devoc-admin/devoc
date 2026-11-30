CREATE TABLE "experts" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "experts_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" text NOT NULL,
	"speciality" text,
	"phone_number" text,
	"email" text NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "experts_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "experts_to_projects" (
	"expert_id" integer NOT NULL,
	"project_id" integer NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "experts_to_projects_expert_id_project_id_pk" PRIMARY KEY("expert_id","project_id")
);
--> statement-breakpoint
ALTER TABLE "experts_to_projects" ADD CONSTRAINT "experts_to_projects_expert_id_fkey" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;