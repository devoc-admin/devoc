import { cn } from "cn";
import {
  MOBILES_IDENTIFIER,
  PALETTES,
  PHASE_CONTENT_CLASSES,
} from "../../use-products-animation";
import { Calendar } from "./components/calendar";
import { ChartWithCards } from "./components/chart-with-cards";
import { Chat } from "./components/chat";
import { MobileMockup } from "./components/mobile-mockup";
import { CalendarIcon } from "./icons/calendar";
import { ChartLineIcon } from "./icons/chart-line";
import { MessageCircleIcon } from "./icons/message-circle";

export function Mobiles() {
  return (
    <div
      className={cn("relative", PHASE_CONTENT_CLASSES)}
      data-anim={MOBILES_IDENTIFIER}
    >
      {Mobile1}
      {Mobile2}
      {Mobile3}
    </div>
  );
}

const Mobile1 = (
  <MobileMockup
    className={cn(
      "absolute top-1/2 left-1/2 translate-y-[-50%] -rotate-8",
      // ↔️
      "translate-x-[-80%]",
      "sm:translate-x-[-110%] sm:opacity-80"
    )}
    Icon={<ChartLineIcon />}
    indexActive={0}
    primaryColor={PALETTES[0][0]}
    secondaryColor={PALETTES[0][1]}
    title="Dashboard"
  >
    <ChartWithCards />
  </MobileMockup>
);
const Mobile2 = (
  <MobileMockup
    className={cn(
      "absolute top-1/2 left-1/2 translate-y-[-45%] -rotate-2 opacity-90",
      // ↔️
      "hidden translate-x-0",
      "sm:block sm:translate-x-[-50%]"
    )}
    Icon={<MessageCircleIcon />}
    indexActive={1}
    primaryColor={PALETTES[1][0]}
    secondaryColor={PALETTES[1][1]}
    title="Messagerie"
  >
    <Chat />
  </MobileMockup>
);
const Mobile3 = (
  <MobileMockup
    className={cn(
      "absolute top-1/2 left-1/2 translate-y-[-50%] rotate-4 opacity-100",
      // ↔️
      "translate-x-0",
      "sm:translate-x-[15%]"
    )}
    Icon={<CalendarIcon />}
    indexActive={2}
    primaryColor={PALETTES[2][0]}
    secondaryColor={PALETTES[2][1]}
    title="Réservation"
  >
    <Calendar />
  </MobileMockup>
);
