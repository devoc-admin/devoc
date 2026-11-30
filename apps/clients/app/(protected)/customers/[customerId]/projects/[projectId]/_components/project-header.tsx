/** biome-ignore-all lint/style/noNestedTernary: exception */
import type { Project } from "@dev-oc/data/db/schema";
import { IconBrandGithubFilled as GithubIcon } from "@tabler/icons-react";
import { getExperts } from "@/lib/experts";
import { getProject } from "@/lib/projects";
import { ProjectExperts } from "./project-experts";
import { ProjectLogo } from "./project-logo";
import { ProjectDetailsSidebar } from "./project-sidebars/project-details-sidebar";
import { ProjectTitle } from "./project-title";

export async function ProjectHeader({ customerId, projectId }: Props) {
  // 📦
  const {
    project,
    project: { githubUrl },
  } = await getProject(customerId, projectId);

  // 👨‍🔧
  const { experts } = await getExperts(customerId, projectId);

  return (
    <div className="flex items-start gap-x-6 border-b pb-6">
      {/* 🖼️ */}
      <ProjectLogo customerId={customerId} projectId={projectId} />
      {/* 🔠 */}
      <ContentContainer>
        <ProjectTitle project={project} />
        <GithubLink url={githubUrl} />
        <ProjectExperts experts={experts} />
      </ContentContainer>
      {/* 📝 */}
      <div className="ml-auto self-start">
        <ProjectDetailsSidebar projectId={projectId} />
      </div>
    </div>
  );
}

interface Props {
  customerId: string;
  projectId: string;
}

// 📦🔠 ================================
function ContentContainer({ children }: { children: React.ReactNode }) {
  return <div className="space-y-1.5">{children}</div>;
}

// 🔗 ================================
const newLocal = /^https?:\/\/github\.com\//u;
export function GithubLink({ url }: { url: Project["githubUrl"] }) {
  if (url === "" || url === null) return null;
  const githubName = url.replace(newLocal, "");
  return (
    <a
      className="flex w-fit items-center gap-x-1 rounded-full bg-[#F0F0F3] px-2.5 py-[0.15rem] text-[0.75rem] font-normal text-[#60646C]"
      href={url}
      rel="noopener"
      target="_blank"
    >
      <GithubIcon size={12} />
      <span className="text-[0.75rem]">{githubName}</span>
    </a>
  );
}
