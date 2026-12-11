import { cn } from "cn";
import { Calendar } from "./components/calendar";
import { ChartWithCards } from "./components/chart-with-cards";
import { Chat } from "./components/chat";
import { MobileMockup } from "./components/mobile-mockup";
import { CalendarIcon } from "./icons/calendar";
import { ChartLineIcon } from "./icons/chart-line";
import { MessageCircleIcon } from "./icons/message-circle";

export function ProductsAnimation() {
  return (
    <Container>
      <Indicator />
      <Mobiles />
    </Container>
  );
}
// 📦
function Container({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "absolute top-0 right-0 grid h-1/2 w-1/2 place-items-center",
        "flex-col gap-y-3"
      )}
    >
      {children}
    </div>
  );
}

// ℹ️ =================================================
function Indicator() {
  return (
    <div className="flex flex-col items-center gap-y-2">
      <Text>Mobile</Text>
      <Dots />
    </div>
  );
}

function Text({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-orange-red text-xs font-bold uppercase">
      {children}
    </span>
  );
}

function Dots() {
  return (
    <div className="flex gap-x-2">
      <Dot />
      <Dot active />
      <Dot />
      <Dot />
    </div>
  );
}

function Dot({ active = false }: { active?: boolean }) {
  return (
    <div
      className={cn(
        "size-2 rounded-full bg-zinc-300 transition-[width]",
        active && "bg-orange-red w-6"
      )}
    />
  );
}

// 📱 =================================================
function Mobiles() {
  return (
    <div className="flex gap-x-3">
      {Mobile1}
      {Mobile2}
      {Mobile3}
    </div>
  );
}

const Mobile1 = (
  <MobileMockup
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
    Icon={<CalendarIcon />}
    indexActive={2}
    primaryColor="#4CB48E"
    secondaryColor="#ECF7F4"
    title="Réservation"
  >
    <Calendar />
  </MobileMockup>
);
