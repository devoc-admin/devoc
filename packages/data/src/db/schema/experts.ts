import { relations } from "drizzle-orm";
import {
  foreignKey,
  integer,
  pgTable,
  // biome-ignore lint/suspicious/noDeprecatedImports: only the variadic primaryKey(...cols) overload is deprecated; the object form used here isn't
  primaryKey,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import { customers, links, projectSteps, projects } from "./customers";
export const experts = pgTable("experts", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),

  name: text("name").notNull(),
  speciality: text("speciality"),
  phoneNumber: text("phone_number"),
  email: text("email").notNull().unique(),
  createdAt: timestamp({ mode: "string", withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp({ mode: "string", withTimezone: true })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date().toISOString()),
});

export const expertsRelations = relations(experts, ({ many }) => ({
  expertsToProjects: many(expertsToProjects),
}));

export type Expert = typeof experts.$inferSelect;
export type NewExpert = typeof experts.$inferInsert;

export const expertsToProjects = pgTable(
  "experts_to_projects",
  {
    expertId: integer("expert_id").notNull(),
    projectId: integer("project_id").notNull(),
    createdAt: timestamp({ mode: "string", withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.expertId, table.projectId] }),
    foreignKey({
      columns: [table.expertId],
      foreignColumns: [experts.id],
      name: "experts_to_projects_expert_id_fkey",
    }).onDelete("cascade"),
    foreignKey({
      columns: [table.projectId],
      foreignColumns: [projects.id],
      name: "experts_to_projects_project_id_fkey",
    }).onDelete("cascade"),
  ]
);

export const expertsToProjectsRelations = relations(
  expertsToProjects,
  ({ one }) => ({
    expert: one(experts, {
      fields: [expertsToProjects.expertId],
      references: [experts.id],
    }),
    project: one(projects, {
      fields: [expertsToProjects.projectId],
      references: [projects.id],
    }),
  })
);

// Lives here rather than in customers.ts to avoid a customers <-> experts import cycle
export const projectsRelations = relations(projects, ({ one, many }) => ({
  customer: one(customers, {
    fields: [projects.customerId],
    references: [customers.id],
  }),
  experts: many(expertsToProjects),
  links: many(links),
  steps: many(projectSteps),
}));
