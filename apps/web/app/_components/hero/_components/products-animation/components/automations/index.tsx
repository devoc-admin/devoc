import { cn } from "cn";
import {
  AUTOMATION_IDENTIFIER,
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
          primaryColor="#2FBA81"
          secondaryColor="#EEFAF5"
        />
        <Line style={{ "--animation-delay": "0s" } as React.CSSProperties} />
        <StepCard
          description="Score > 70"
          icon={<FilterIcon />}
          name="Filtre"
          primaryColor="#1223FE"
          secondaryColor="#EDF0FF"
        />
        <Line style={{ "--animation-delay": "1.5s" } as React.CSSProperties} />
        <StepCard
          description="Qualification"
          icon={<AiIcon />}
          name="IA"
          primaryColor="#895AF6"
          secondaryColor="#F6F2FF"
        />
      </div>
      {/* 2️⃣ second row */}
      <div className="col-span-full" />
      {/* 3️⃣ third row */}
      <div className="col-span-full grid grid-cols-subgrid">
        <StepCard
          description="Mise à jour"
          icon={<DatabaseIcon />}
          name="CRM"
          primaryColor="#63738A"
          secondaryColor="#F3F5F6"
        />
        <Line style={{ "--animation-delay": "1s" } as React.CSSProperties} />
        <StepCard
          description="#Sales"
          icon={<AirplaneIcon />}
          name="Slack"
          primaryColor="#132CFF"
          secondaryColor="#EDF0FF"
        />
      </div>
    </Container>
  );
}

// 📦 ======================
function Container({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(PHASE_CONTENT_CLASSES, s.automation)}
      data-anim={AUTOMATION_IDENTIFIER}
    >
      <div className={cn("grid w-150 grid-cols-5 grid-rows-3")}>{children}</div>
    </div>
  );
}
