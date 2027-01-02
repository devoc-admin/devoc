import type { SVGProps } from "react";

export function ExternalLinkLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      className="icon icon-tabler icons-tabler-outline icon-tabler-browser-maximize"
      fill="none"
      height={24}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 24 24"
      width={24}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Lien vers le site personnel</title>
      <path d="M0 0h24v24H0z" fill="none" stroke="none" />
      <path d="M4 8h8" />
      <path d="M20 11.5v6.5a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h6.5" />
      <path d="M8 4v4" />
      <path d="M16 8l5 -5" />
      <path d="M21 7.5v-4.5h-4.5" />
    </svg>
  );
}
