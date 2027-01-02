import Image from "next/image";
import { cn } from "@/lib/utils";
import { ExternalLinkLogo } from "./external-link-logo";
import { GitHub } from "./github-logo";
import { LinkedIn } from "./linkedin-logo";
export function Portrait({
  firstName,
  lastName,
  title,
  description,
  src,
  siteUrl,
  linkedInUrl,
  githubUrl,
}: Props) {
  return (
    <Container>
      <PortraitImage alt={firstName} src={src} />
      <TitlesContainer>
        <PortraitName firstName={firstName} lastName={lastName} />
        <PortraitTitle>{title}</PortraitTitle>
      </TitlesContainer>
      <PortraitDescription>{description}</PortraitDescription>
      <SocialLinks
        githubUrl={githubUrl}
        linkedInUrl={linkedInUrl}
        siteUrl={siteUrl}
      />
    </Container>
  );
}

// 📦 ====================================
function Container({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        // ↔️
        "flex flex-col sm:row-span-full sm:grid sm:grid-cols-subgrid sm:grid-rows-subgrid",
        "gap-y-3 lg:gap-y-4"
      )}
    >
      {children}
    </div>
  );
}

// 📸 ====================================
function PortraitImage({ alt, src }: { alt: string; src: string }) {
  return (
    <div
      className={cn(
        "relative col-span-full grow overflow-hidden",
        // ↔️
        "h-100 md:h-112.5 lg:h-162.5"
      )}
    >
      <Image
        alt={alt}
        className="object-cover"
        fill
        sizes="(min-width: 640px) 50vw, 100vw"
        src={src}
      />
    </div>
  );
}

// 📦🆎🔠 ====================================
function TitlesContainer({ children }: { children: React.ReactNode }) {
  return <div className="space-y-0.5">{children}</div>;
}

// 🆎 ====================================
function PortraitName({
  firstName,
  lastName,
}: Pick<Props, "firstName" | "lastName">) {
  return (
    <h3
      className={cn(
        "font-geist text-orange-red flex items-baseline gap-x-4 leading-[1.1]! font-medium tracking-tight",
        "xs:text-[3rem] text-[2.7rem] sm:text-[2.6rem] md:text-[2.8rem] lg:text-[3.4rem] xl:text-[2.3rem] 2xl:text-[2.6rem]"
      )}
    >
      <span>{firstName}</span>
      <span>{lastName}</span>
    </h3>
  );
}

// 🔠 ====================================
function PortraitTitle({ children }: { children: React.ReactNode }) {
  return (
    <h4
      className={cn(
        "font-geist-mono text-foreground-dark/70 text-base leading-[1.1]! tracking-tighter"
      )}
    >
      {children}
    </h4>
  );
}

// 🔤 ====================================
function PortraitDescription({ children }: { children: React.ReactNode }) {
  return (
    <p className={cn("text-foreground-dark text-lg leading-snug")}>
      {children}
    </p>
  );
}

// 🔗🔗🔗 ====================================
function SocialLinks({
  githubUrl,
  linkedInUrl,
  siteUrl,
}: Pick<Props, "githubUrl" | "linkedInUrl" | "siteUrl">) {
  return (
    <div className="flex items-center gap-x-3">
      <a href={linkedInUrl} rel="noopener" target="_blank">
        <LinkedIn className="size-6" />
      </a>
      <a href={githubUrl} rel="noopener" target="_blank">
        <GitHub className="size-6.5" />
      </a>
      <a href={siteUrl} rel="noopener" target="_blank">
        <ExternalLinkLogo className="-ml-0.5 size-[1.9rem]" />
      </a>
    </div>
  );
}

// 🗿 ==================================
interface Props {
  description: string;
  firstName: string;
  githubUrl: string;
  lastName: string;
  linkedInUrl: string;
  siteUrl: string;
  src: string;
  title: string;
}
