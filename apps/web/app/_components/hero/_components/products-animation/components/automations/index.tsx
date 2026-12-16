import { cn } from "cn";
import {
  AUTOMATION_IDENTIFIER,
  PALETTES,
  PHASE_CONTENT_CLASSES,
} from "../../use-products-animation";
import { Line } from "./components/line";
import { StepCard } from "./components/step-card";
import { AiIcon } from "./icons/ai";
import { AirplaneIcon } from "./icons/airplane";
import { DatabaseIcon } from "./icons/database";
import { FilterIcon } from "./icons/filter";
import { WebhookIcon } from "./icons/webhook";
import s from "./style.module.css";

export function Automation() {
  return (
    <Container>
      {/* 1️⃣ first row */}
      <div className="col-span-full grid grid-cols-subgrid">
        <StepCard
          description="Nouveau lead"
          icon={<WebhookIcon />}
          name="Webhook"
          primaryColor={PALETTES[0][0]}
          secondaryColor={PALETTES[0][1]}
        />
        <Line style={{ "--animation-delay": "0s" } as React.CSSProperties} />
        <StepCard
          description="Score > 70"
          icon={<FilterIcon />}
          name="Filtre"
          primaryColor={PALETTES[2][0]}
          secondaryColor={PALETTES[2][1]}
        />
        <Line
          className={cn("hidden", "2xl:block")}
          style={{ "--animation-delay": "1.5s" } as React.CSSProperties}
        />
        <StepCard
          className={cn("hidden", "2xl:flex")}
          description="Qualification"
          icon={<AiIcon />}
          name="IA"
          primaryColor={PALETTES[1][0]}
          secondaryColor={PALETTES[1][1]}
        />
      </div>
      {/* 2️⃣ second row */}
      <div
        className={cn(
          "col-span-full",
          // ↔️
          "hidden",
          "2xl:block"
        )}
      />
      {/* 3️⃣ third row */}
      <div className="col-span-full grid grid-cols-subgrid">
        <StepCard
          description="Mise à jour"
          icon={<DatabaseIcon />}
          name="CRM"
          primaryColor="#64748B"
          secondaryColor="#F3F5F6"
        />
        <Line style={{ "--animation-delay": "1s" } as React.CSSProperties} />
        <StepCard
          description="#Sales"
          icon={<AirplaneIcon />}
          name="Slack"
          primaryColor={PALETTES[2][0]}
          secondaryColor={PALETTES[2][1]}
        />
      </div>
    </Container>
  );
}

// 📦 ======================
function Container({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(PHASE_CONTENT_CLASSES)}
      data-anim={AUTOMATION_IDENTIFIER}
    >
      {/* Entry keyframes live on the child so they don't override the
          container's exit transition (opacity/scale) */}
      <div
        className={cn(
          "grid",
          // ↔️
          "w-100 grid-cols-[auto_1fr_auto] grid-rows-2 gap-y-8",
          "xs:w-125",
          "sm:w-150 sm:grid-cols-3",
          "2xl:grid-cols-5",
          s.automation
        )}
      >
        {children}
      </div>
    </div>
  );
}
