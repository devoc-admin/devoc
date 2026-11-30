import Image from "next/image";

export function ProjectLogo({
  customerId,
  projectId,
}: {
  customerId: string;
  projectId: string;
}) {
  const imageSrc = `/api/customers/${customerId}/projects/${projectId}/logo`;
  return (
    <Image
      alt=""
      className="size-16 rounded-sm object-contain"
      height={64}
      src={imageSrc}
      unoptimized
      width={64}
    />
  );
}
