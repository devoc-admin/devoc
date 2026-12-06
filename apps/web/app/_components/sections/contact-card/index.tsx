"use client";
import {
  MapPin as LocalisationIcon,
  Mail as MailIcon,
  Smartphone as PhoneIcon,
} from "lucide-react";
import { SectionCatchline } from "@/components/dev-oc/section-catchline";
import { cn } from "@/lib/utils";
import { ContactItem } from "./contact-item";
import s from "./style.module.css";

export function ContactCard() {
  return (
    <Card>
      {/* 🔙 */}
      <Background />
      {/* 1️⃣⬅️ */}
      <Left>
        <ParlonsProjet />
        <Description />
      </Left>
      {/* 2️⃣➡️ */}
      <ItemsContainer>
        {itemContacts.map(({ id, ...props }) => (
          <ContactItem {...props} key={id} />
        ))}
      </ItemsContainer>
    </Card>
  );
}

// 📦
function Card({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        s.contactCard,
        "flex items-start",
        "scroll-mt-12",
        "relative",
        "rounded-3xl",
        "border-foreground-dark/10 border",
        "bg-surface-dark",
        "overflow-hidden",
        // ↔️
        "justify-between",
        "gap-x-12 lg:gap-x-20 xl:gap-x-24",
        "gap-y-12",
        "flex-col md:flex-row",
        "xs:px-8 xs:py-8 px-6 py-8 sm:px-12 sm:py-12 2xl:px-22 2xl:py-22"
      )}
      id="contact"
    >
      {children}
    </div>
  );
}

// 📦
function Left({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "relative max-w-[55ch]",
        // ↔️
        "space-y-8",
        "2xl:space-y-10"
      )}
    >
      {children}
    </div>
  );
}

//🔙
function Background() {
  return (
    <div className="absolute inset-0 size-full opacity-30">
      {/* 🟡 */}
      <div
        className={cn(
          "absolute bottom-0 left-0",
          "aspect-square h-[80%]",
          "rounded-full",
          "-translate-x-1/2 translate-y-1/2",
          "from-primary-lighter bg-radial to-transparent to-80%",
          "blur-2xl"
        )}
      />
      {/* 🟠 */}
      <div
        className={cn(
          "absolute top-0 right-0",
          "aspect-square h-full",
          "translate-x-1/4 -translate-y-1/4",
          "rounded-full",
          "from-orange-red bg-radial to-transparent to-80%",
          "blur-2xl"
        )}
      />
    </div>
  );
}

// 🆎
function ParlonsProjet() {
  return (
    <SectionCatchline
      className={cn(
        // ↔️
        "leading-[0.9]!",
        "text-5xl font-medium",
        "xs:font-medium xs:text-5xl",
        "sm:text-5xl sm:font-light",
        "md:text-5xl md:font-light",
        "lg:text-5xl lg:font-light",
        "xl:text-6xl xl:font-light",
        "2xl:text-8xl 2xl:font-normal"
      )}
    >
      {" "}
      Parlons de votre{" "}
      <span className="from-orange-red to-primary-lighter bg-linear-to-r bg-clip-text font-medium text-transparent">
        projet
      </span>
      .{" "}
    </SectionCatchline>
  );
}

// 🔠
function Description() {
  return (
    <p className={cn("text-foreground-dark/70", "text-lg 2xl:text-xl")}>
      Décrivez-nous votre besoin en quelques lignes. Nous vous répondons sous
      24h ouvrées avec une première grille de lecture. Sans engagement, sans
      jargon.
    </p>
  );
}

// 📦
function ItemsContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn("relative", "w-full", "md:max-w-130 md:min-w-80")}>
      {children}
    </div>
  );
}

const itemContacts = [
  {
    href: "mailto:contact@dev-oc.fr",
    Icon: MailIcon,
    id: "email",
    label: "Email",
    value: "contact@dev-oc.fr",
  },
  {
    href: "tel:+33620239838",
    Icon: PhoneIcon,
    id: "tel-1",
    label: "Téléphone — Thibaut",
    value: "+33 6 20 23 98 38",
  },
  {
    href: "tel:+33658889701",
    Icon: PhoneIcon,
    id: "tel-2",
    label: "Téléphone — Clément",
    value: "+33 6 58 88 97 01",
  },
  {
    href: "",
    Icon: LocalisationIcon,
    id: "localisation",
    label: "Localisation",
    value: "Carcassonne, France",
  },
];
