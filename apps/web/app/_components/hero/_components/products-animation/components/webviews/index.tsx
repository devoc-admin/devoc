import { cn } from "cn";
import {
  PALETTES,
  PHASE_CONTENT_CLASSES,
  WEB_VIEWS_IDENTIFIER,
} from "../../use-products-animation";
import { ArticleCard } from "./components/article-card/article-card";
import { BigCard } from "./components/big-card/big-card";
import { BigLines } from "./components/big-lines";
import { Chart } from "./components/chart";
import { Header } from "./components/header";
import { MiniCard } from "./components/mini-card/mini-card";
import { Webview } from "./components/webview";

export function WebViews() {
  return (
    <div
      className={cn("relative w-150", PHASE_CONTENT_CLASSES)}
      data-anim={WEB_VIEWS_IDENTIFIER}
    >
      {Webview1}
      {Webview2}
      {Webview3}
    </div>
  );
}

// =============================
const Webview1 = (
  <Webview
    className={cn(
      "absolute top-1/2 left-1/2",
      "translate-x-[-70%] translate-y-[-80%] -rotate-4"
    )}
    primaryColor={PALETTES[0][0]}
    secondaryColor={PALETTES[0][0]}
  >
    <div className="grid grow grid-cols-10 gap-x-6">
      <div className="col-span-6 self-center">
        <BigLines />
      </div>
      <div className="col-span-4">
        <BigCard />
      </div>
    </div>
  </Webview>
);

const Webview2 = (
  <Webview
    className={cn(
      "absolute top-1/2 left-1/2",
      "translate-x-[-50%] translate-y-[-50%] -rotate-1"
    )}
    primaryColor={PALETTES[1][0]}
    secondaryColor={PALETTES[1][0]}
  >
    <Header alternate />
    <div className="grid grow grid-cols-3 gap-x-4">
      <ArticleCard />
      <ArticleCard active />
      <ArticleCard />
    </div>
  </Webview>
);

const Webview3 = (
  <Webview
    className={cn(
      "absolute top-1/2 left-1/2",
      "translate-x-[-25%] translate-y-[-30%] rotate-3"
    )}
    primaryColor={PALETTES[2][0]}
    secondaryColor={PALETTES[2][1]}
  >
    <Header />
    <div className="grid grow grid-cols-3 gap-x-6">
      <div className="col-span-2">
        <Chart />
      </div>
      <div className="flex flex-col justify-between gap-y-3">
        <MiniCard active />
        <MiniCard />
        <MiniCard />
      </div>
    </div>
  </Webview>
);
