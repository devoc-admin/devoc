import { Badge } from "@/components/ui/badge";
import type { getProject } from "@/lib/projects";

export function ProjectTitle({
  project,
}: {
  project: Awaited<ReturnType<typeof getProject>>["project"];
}) {
  const { createdAt, dueDate, name } = project;

  // 🟢🔵🔴
  const { isInProgress, isFinished, isUpcoming } = getProjectStatus({
    createdAt,
    dueDate,
  });

  return (
    <div className="flex items-center gap-x-4">
      <h1 className="text-2xl font-medium">{name}</h1>
      {/* 🔵 */}
      {isUpcoming && (
        <Badge className="mt-1" variant="secondary">
          À venir
        </Badge>
      )}
      {/* 🟢 */}
      {isInProgress && <Badge className="mt-1">En cours</Badge>}
      {/* 🔴 */}
      {isFinished && (
        <Badge className="mt-1" variant="secondary">
          Terminé
        </Badge>
      )}
    </div>
  );
}

// 🔧
function getProjectStatus({
  createdAt,
  dueDate,
}: {
  createdAt: string;
  dueDate: string | null;
}) {
  // 🟢
  const isFinished = dueDate ? new Date(dueDate) < new Date() : false;

  //🔵
  const isUpcoming = createdAt ? new Date(createdAt) > new Date() : false;

  // 🟢
  const isInProgress = !(isUpcoming || isFinished);

  return {
    isInProgress,
    isFinished,
    isUpcoming,
  };
}
