import { cn } from "cn";
import { Calendar } from "./components/calendar";
import { ChartWithCards } from "./components/chart-with-cards";
import { Chat } from "./components/chat";
import { MobileMockup } from "./components/mobile-mockup";
import { CalendarIcon } from "./icons/calendar";
import { ChartLineIcon } from "./icons/chart-line";
import { MessageCircleIcon } from "./icons/message-circle";

const ORANGE_YELLOW =
  "color-mix(in oklch, var(--primary), var(--primary-lighter) 50%)";
const ORANGE_RED = "var(--orange-red)";
const ORANGE = `color-mix(in oklch, ${ORANGE_YELLOW}, ${ORANGE_RED})`;

const tint = (color: string) => `color-mix(in oklch, ${color} 12%, white)`;

const PALETTES = [
  [ORANGE_YELLOW, tint(ORANGE_YELLOW)],
  [ORANGE, tint(ORANGE)],
  [ORANGE_RED, tint(ORANGE_RED)],
];

export function Mobiles() {
  return (
    <div className="relative flex h-130 w-150 gap-x-3">
      {Mobile1}
      {Mobile2}
      {Mobile3}
    </div>
  );
}

const Mobile1 = (
  <MobileMockup
    className={cn(
      "absolute top-1/2 left-1/2",
      "translate-x-[-110%] translate-y-[-50%]",
      "opacity-80",
      "-rotate-8"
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
      "absolute top-1/2 left-1/2",
      "translate-x-[-50%] translate-y-[-45%]",
      "-rotate-2",
      "opacity-90"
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
      "absolute top-1/2 left-1/2",
      "translate-x-[15%] translate-y-[-50%]",
      "rotate-4",
      "opacity-100"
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
