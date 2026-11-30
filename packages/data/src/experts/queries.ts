import { db } from "@dev-oc/data/db";
import { experts, expertsToProjects } from "@dev-oc/data/db/schema";
import { asc, eq } from "drizzle-orm";

export async function getExpertsByProjectId(projectId: number) {
  return await db
    .select({
      email: experts.email,
      id: experts.id,
      name: experts.name,
      phoneNumber: experts.phoneNumber,
      speciality: experts.speciality,
    })
    .from(expertsToProjects)
    .innerJoin(experts, eq(expertsToProjects.expertId, experts.id))
    .where(eq(expertsToProjects.projectId, projectId))
    .orderBy(asc(experts.name));
}

export async function getExpertById(expertId: number) {
  return await db.query.experts.findFirst({
    columns: {
      id: true,
      name: true,
      phoneNumber: true,
      email: true,
      speciality: true,
    },
    where: eq(experts.id, expertId),
  });
}
