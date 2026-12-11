import { cn } from "cn";
import { ChartWithCards } from "./components/chart-with-cards";
import { MobileMockup } from "./components/mobile-mockup";
import { CalendarIcon } from "./icons/calendar";
import { ChartLineIcon } from "./icons/chart-line";
import { MessageCircleIcon } from "./icons/message-circle";

export function ProductsAnimation() {
  return (
    <Container>
      {Mobile1}
      {Mobile2}
      {Mobile3}
    </Container>
  );
}
// 📦
function Container({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "absolute top-0 right-0 grid h-1/2 w-1/2 place-items-center border border-red-900",
        "flex gap-x-3"
      )}
    >
      {children}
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
    <ChartWithCards />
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
    <ChartWithCards />
  </MobileMockup>
);
