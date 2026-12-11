import { Chart } from "./chart";
import { ChartCards } from "./chart-cards";

export function ChartWithCards() {
  return (
    <div className="space-y-4">
      <Chart />
      <ChartCards />
    </div>
  );
}
