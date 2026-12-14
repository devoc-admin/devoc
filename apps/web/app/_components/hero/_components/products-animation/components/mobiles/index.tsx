import { cn } from "cn";
import { Calendar } from "./components/calendar";
import { ChartWithCards } from "./components/chart-with-cards";
import { Chat } from "./components/chat";
import { MobileMockup } from "./components/mobile-mockup";
import { CalendarIcon } from "./icons/calendar";
import { ChartLineIcon } from "./icons/chart-line";
import { MessageCircleIcon } from "./icons/message-circle";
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
    primaryColor="#0138FF"
    secondaryColor="#E4E9FF"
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
    primaryColor="#9970F8"
    secondaryColor="#F1EDFD"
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
    primaryColor="#4CB48E"
    secondaryColor="#ECF7F4"
    title="Réservation"
  >
    <Calendar />
  </MobileMockup>
);
