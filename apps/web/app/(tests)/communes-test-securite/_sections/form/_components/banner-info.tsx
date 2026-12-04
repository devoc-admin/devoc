import { cn } from "cn";

export function BannerInfo() {
  return (
    <OuterContainer>
      <QuoteContainer>
        En 2024, une commune de moins de 25 000 habitants sur dix a été victime
        d'une cyberattaque.
      </QuoteContainer>
      <SourceLink>Banque des territoires</SourceLink>
    </OuterContainer>
  );
}

// 📦
function OuterContainer({ children }: { children: React.ReactNode }) {
  return <figure>{children}</figure>;
}

// 📦
function QuoteContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn("bg-orange-red px-12 py-10")}>
      <blockquote className="relative text-2xl">
        <QuotationLeft />
        <p className="font-raleway font-bold text-white">{children}</p>
        <QuotationRight />
      </blockquote>
    </div>
  );
}

function SourceLink({ children }: { children: React.ReactNode }) {
  return (
    <figcaption className={cn("bg-[#F8F8F8] px-4 py-2")}>
      <a
        className="font-geist-pixel flex items-center gap-x-1.5 text-base underline"
        href="https://www.banquedesterritoires.fr"
        rel="noopener noreferrer"
        target="_blank"
      >
        <BookmarkIcon size={18} />
        <span>{children}</span>
      </a>
    </figcaption>
  );
}

// ‟
function QuotationMarkIcon() {
  return (
    <svg
      height="14.615384615384613"
      viewBox="-1.5 2.692 19 14.615"
      width="19"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Quotation mark</title>
      <path
        d="M3.198 4a3.763 3.614 90 0 0-3.602 3.75c0 0.906 0.183 1.75 0.648 2.445 0.329 0.497 0.896 0.788 1.436 1.099 0.006 0.988-0.006 1.23-0.755 2.529-0.489 0.847 0.452 1.804 1.254 1.275 1.703-1.127 2.862-2.136 3.61-3.324C6.536 10.587 6.799 9.26 6.799 7.75a3.756 3.608 90 0 0-3.601-3.75m9.604 0a3.763 3.614 90 0 0-3.601 3.75c0 0.906 0.183 1.75 0.648 2.445 0.329 0.497 0.896 0.788 1.436 1.099 0.006 0.988-0.005 1.23-0.756 2.529-0.489 0.847 0.452 1.804 1.255 1.275 1.703-1.127 2.862-2.136 3.609-3.324C16.14 10.587 16.404 9.26 16.404 7.75a3.756 3.608 90 0 0-3.602-3.75"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function QuotationLeft() {
  return (
    <div className="absolute top-0 left-0 -translate-x-[calc(100%+0.4em)] translate-y-[-0.1lh] rotate-180">
      <QuotationMarkIcon />
    </div>
  );
}
function QuotationRight() {
  return (
    <div className="absolute right-0 bottom-0 translate-y-[0.5lh]">
      <QuotationMarkIcon />
    </div>
  );
}

// 🖼️
function BookmarkIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      height={size}
      viewBox="1.333 1.333 20 20"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Bookmark icon</title>
      <g>
        <path
          d="M16.688 18.727L14.156 19.978 14.277 8.373 16.597 7.153 16.688 18.727Z"
          fill="#1C1F214D"
        />
        <path d="M14.237 8.252L16.526 7.117" fill="none" stroke="#1C1F21" />
        <path
          d="M5.979 5.186C5.979 4.602 6.595 4.225 7.114 4.49L13.478 7.732C14.002 8 14.332 8.538 14.332 9.125L14.332 19.928C14.332 20.121 14.08 20.197 13.973 20.035L10.536 14.822C10.318 14.492 9.889 14.375 9.536 14.552L6.543 16.041C6.283 16.171 5.979 15.982 5.979 15.692L5.979 5.186Z"
          fill="none"
          stroke="#1C1F21"
        />
        <path
          d="M6.392 4.501L8.568 3.449C8.896 3.29 9.277 3.293 9.603 3.455L16.028 6.671C16.425 6.87 16.675 7.276 16.675 7.719V18.402C16.675 18.699 16.507 18.97 16.242 19.101L14.237 20.097"
          fill="none"
          stroke="#1C1F21"
        />
      </g>
    </svg>
  );
}
