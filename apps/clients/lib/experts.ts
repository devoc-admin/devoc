import { getExpertsByProjectId } from "@dev-oc/data/experts";
import { notFound } from "next/navigation";
import { cache } from "react";
import { getProject } from "@/lib/projects";

export const getExperts = cache(
  async (customerId: string, projectId: string) => {
    const id = Number(projectId);
    const [{ project }, experts] = await Promise.all([
      getProject(customerId, projectId),
      Number.isInteger(id) && id > 0 ? getExpertsByProjectId(id) : [],
    ]);
    if (project?.id !== id) notFound();
    return { experts };
  }
);
