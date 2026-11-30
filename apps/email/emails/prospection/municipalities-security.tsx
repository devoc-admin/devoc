import {
  Body,
  Column,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  pixelBasedPreset,
  Row,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";
import { Fragment } from "react";

const MunicipalitySecurityEmail = () => (
  <Html dir="ltr" lang="fr">
    <CustomTailwind>
      <Head>
        <FontLink />
      </Head>
      <Preview>Cybersécurité - Testez votre niveau de sécurité !</Preview>
      <Body className="m-0 bg-white font-sans text-black">
        <Container className="mx-auto max-w-[600px] bg-white font-sans">
          <Adornments />
          <Spacer height={16} />
          <Spacer height={42} />
          <PourFaireFaceACetteRecrudescence />
          <Spacer height={36} />
          <NousAvonsAinsiCree />
          <Spacer height={22} />
          <ComputeYourScore />
          <Spacer height={36} />
          <VousTrouverezEgalement />
          <Spacer height={72} />
          <DevOcPresentation />
        </Container>
      </Body>
    </CustomTailwind>
  </Html>
);

// ⚜ ==============================================
function Adornments() {
  return (
    <table cellPadding={0} cellSpacing={0} role="presentation" width="100%">
      <tbody>
        {[0, 1, 2].map((i) => (
          <Fragment key={i}>
            {i > 0 && (
              <tr>
                <td className="text-[0px] leading-[0px]" height={3}>
                  &nbsp;
                </td>
              </tr>
            )}
            <tr>
              <td
                className="bg-brand text-[0px] leading-[0px]"
                // biome-ignore lint/style/noNestedTernary: exception
                height={i === 0 ? 16 : i === 1 ? 7 : 3}
              >
                &nbsp;
              </td>
            </tr>
          </Fragment>
        ))}
      </tbody>
    </table>
  );
}

// 🔠 =============================================
function PourFaireFaceACetteRecrudescence() {
  return (
    <Section>
      <Row>
        <Column align="center" className="px-6 pb-16 text-center align-middle">
          <Text className="m-0 text-left text-xl leading-6 font-medium">
            Pour faire face à cette recrudescence, le collectif Dev’Oc mène des
            actions de prévention et d’éducation numérique{" "}
            <span className="font-bold">auprès des équipes municipales</span>
          </Text>
        </Column>
      </Row>
      <Row>
        <Column align="center" className="text-center align-middle">
          <Img
            alt=""
            className="mx-auto block w-[30%] max-w-[90px]"
            src={`${assetsUrl}/shield.png`}
            width={80}
          />
        </Column>
      </Row>
    </Section>
  );
}

// 🔠 =============================================
function NousAvonsAinsiCree() {
  return (
    <Text className="mx-auto max-w-[35ch] px-6 text-center text-xl leading-6 font-medium">
      Nous avons ainsi créé un{" "}
      <span className="font-bold">test gratuit et en ligne</span> pour
      identifier les points à améliorer dans votre stratégie numérique
    </Text>
  );
}

// 🆕 =============================================
function ComputeYourScore() {
  return (
    <Link
      className="bg-brand font-display mx-auto block w-fit max-w-[75%] cursor-pointer rounded-full px-6 py-0.5 text-white"
      href="#"
      target="_blank"
    >
      <Text className="mx-auto max-w-[35ch] text-center text-2xl leading-[110%]! font-bold font-medium text-wrap">
        Calculer votre score
      </Text>
    </Link>
  );
}

// 🔠 =============================================
function VousTrouverezEgalement() {
  return (
    <Section>
      <Row>
        <Column align="center" className="px-6 pb-8 text-center align-middle">
          <Text className="m-0 text-xl leading-6 font-medium">
            Vous y trouverez également des conseils pour adopter les bons
            réflexes et apprendre à réagir en cas de cyberattaque
          </Text>
        </Column>
      </Row>
      <Row>
        <Column align="center" className="text-center align-middle">
          <Img
            alt=""
            className="mx-auto block w-[35%] max-w-[110px]"
            src={`${assetsUrl}/hand.png`}
            width={100}
          />
        </Column>
      </Row>
    </Section>
  );
}

// 🌼 =============================================
function DevOcPresentation() {
  const bg = `${assetsUrl}/dev-oc-background-v1-large.png`;
  return (
    <table cellPadding={0} cellSpacing={0} role="presentation" width="100%">
      <tbody>
        <tr>
          <td
            // Show fallback plain brand color instead of a repeated image.
            {...{ bgcolor: "#FF5709" }}
            className="px-6 pt-8 pb-24 text-white"
            style={{
              backgroundColor: "#FF5709",
              backgroundImage: `url('${bg}')`,
              backgroundPosition: "center bottom",
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
            }}
            valign="top"
          >
            <DevOcTitle />
            <Spacer height={24} />
            <DevOcSubtitle />
            <Spacer height={32} />
            <DevOcPortrait />
            <Spacer height={32} />
            <VisitOurSiteButton />
          </td>
        </tr>
      </tbody>
    </table>
  );
}

// 🆎
function DevOcTitle() {
  return (
    <Heading
      as="h2"
      className="font-display m-0 text-[78px] leading-[1.1]"
      style={{ textShadow: "0 4px 4px rgba(0, 0, 0, 0.25)" }}
    >
      Dev'Oc
    </Heading>
  );
}

// 🔤
function DevOcSubtitle() {
  return (
    <Text
      className="m-0 text-lg leading-6 text-white"
      style={{ textShadow: "0 2px 2px rgba(0, 0, 0, 0.25)" }}
    >
      Collectif d’ingénieurs, Dev’Oc mène des actions locales pour conseiller
      entreprises et collectivités sur leur stratégie numérique et leur
      permettre de faire face à leurs obligations en matière d’accessibilité et
      de protection des données.
    </Text>
  );
}

// 🖼️
function DevOcPortrait() {
  return (
    <Img
      alt="Photo de groupe de Dev'Oc"
      className="max-w-full"
      src={`${assetsUrl}/dev-oc-portrait-v1.png`}
    />
  );
}

// 🆕🔗
function VisitOurSiteButton() {
  return (
    <Link
      className="font-display mx-auto block w-fit max-w-[75%] cursor-pointer rounded-full bg-white px-6 py-0.5"
      href="#"
      target="_blank"
    >
      <Text className="mx-auto max-w-[35ch] text-center text-2xl leading-[110%]! font-light text-wrap text-[#FF7711]">
        Visiter notre site
      </Text>
    </Link>
  );
}

// ↕️ =============================================
// Vertical space that also works in Outlook desktop (ignores margin on tables)
function Spacer({ height }: { height: number }) {
  return (
    <table cellPadding={0} cellSpacing={0} role="presentation" width="100%">
      <tbody>
        <tr>
          <td className="text-[0px] leading-[0px]" height={height}>
            &nbsp;
          </td>
        </tr>
      </tbody>
    </table>
  );
}

// 🖼️ =============================================
const assetsUrl =
  process.env.NODE_ENV === "development"
    ? "/static/municipalities-security"
    : "https://dev-oc.fr/emails/municipalities-security";

// 🖊️ =============================================

const FontLink = () => (
  <link
    href="https://fonts.googleapis.com/css2?family=Oxanium:wght@500;700&family=Racing+Sans+One&display=swap"
    rel="stylesheet"
  />
);

// Used by clients that don't load web fonts (Gmail, Outlook desktop)
const fallbackFonts = [
  "-apple-system",
  "BlinkMacSystemFont",
  "'Segoe UI'",
  "Roboto",
  "'Helvetica Neue'",
  "Ubuntu",
  "sans-serif",
];

function CustomTailwind({ children }: { children: React.ReactNode }) {
  return (
    <Tailwind
      config={{
        presets: [pixelBasedPreset],
        theme: {
          extend: {
            colors: { brand: "#FF5709" },
            fontFamily: {
              display: ["'Racing Sans One'", ...fallbackFonts],
              sans: ["Oxanium", ...fallbackFonts],
            },
          },
        },
      }}
    >
      {children}
    </Tailwind>
  );
}

export default MunicipalitySecurityEmail;
