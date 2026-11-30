import { Fragment } from "react";
import type { getExperts } from "@/lib/experts";
import { ProjectExpertSidebar } from "./project-sidebars/project-expert-sidebar";
export function ProjectExperts({
  experts,
}: Awaited<ReturnType<typeof getExperts>>) {
  if (experts.length === 0) return null;

  return (
    <div className="text-sm">
      <span className="font-semibold">Référents : </span>
      {experts.map((expert, index) => (
        <Fragment key={expert.id}>
          {index > 0 && ", "}
          <ProjectExpertSidebar expert={expert} />
        </Fragment>
      ))}
    </div>
  );
}
