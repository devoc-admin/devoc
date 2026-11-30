ALTER TABLE "experts_to_projects" DROP CONSTRAINT "experts_to_projects_expert_id_fkey";
--> statement-breakpoint
ALTER TABLE "experts_to_projects" ADD CONSTRAINT "experts_to_projects_project_id_fkey" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "experts_to_projects" ADD CONSTRAINT "experts_to_projects_expert_id_fkey" FOREIGN KEY ("expert_id") REFERENCES "public"."experts"("id") ON DELETE cascade ON UPDATE no action;