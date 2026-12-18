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
          // ↔️
          "hidden",
          "2xl:col-start-3 2xl:col-end-6 2xl:grid 2xl:grid-cols-subgrid"
        )}
      >
        <CurvedLine />
      </div>
      {/* 3️⃣ third row */}
      <div className="col-span-full grid grid-cols-subgrid">
        <StepCard
          description="Mise à jour"
          icon={<DatabaseIcon />}
          name="CRM"
          primaryColor="#64748B"
          secondaryColor="#F3F5F6"
        />
        <Line
          ballDirection="reverse"
          style={{ "--animation-delay": "1s" } as React.CSSProperties}
        />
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

function CurvedLine() {
  return (
    <svg aria-hidden="true" height="100" viewBox="0 0 450 100" width="450">
      {/* Arrow head */}
      <path
        d="
           M 85, 95
           L  90, 100
           L  95, 95"
        fill="none"
        stroke="var(--color-gray-300)"
        strokeLinecap="round"
        strokeWidth="2"
      />
      {/* Line */}
      <path
        d="
           M 90.5, 100
           Q 80, 50, 225, 50
           Q 360, 50, 360, 0"
        fill="none"
        id="route"
        stroke="var(--color-gray-300)"
        strokeDasharray="3 3"
        strokeLinecap="butt"
        strokeWidth="2"
      />
      <circle fill="var(--color-orange-red)" r="6">
        <animateMotion
          calcMode="linear"
          dur="6s"
          keyPoints="1;0"
          keyTimes="0;1"
          repeatCount="indefinite"
        >
          <mpath href="#route" />
        </animateMotion>
      </circle>
    </svg>
  );
}

// 📦 ======================
function Container({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        PHASE_CONTENT_CLASSES,
        // Override only the *active* display: a bare `grid` would make cn
        // drop `hidden` and get beaten by `data-[active=true]:block`
        "place-items-center data-[active=true]:grid"
      )}
      data-anim={AUTOMATION_IDENTIFIER}
    >
      {/* Entry keyframes live on the child so they don't override the
          container's exit transition (opacity/scale) */}
      <div
        className={cn(
          "grid",
          // ↔️
          "w-100 grid-cols-[auto_1fr_auto] grid-rows-2",
          "xs:w-125 xs:gap-y-8",
          "sm:w-150 sm:grid-cols-3 sm:gap-y-8",
          "2xl:w-fit 2xl:grid-cols-[170px_80px_170px_80px_170px] 2xl:grid-rows-[1fr_auto_1fr] 2xl:gap-y-0",
          s.automation
        )}
      >
        {children}
      </div>
    </div>
  );
}
