import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import { HeaderWrapper } from "../_components/header-wrapper";
import { LI } from "../_components/li";
import { ListItems } from "../_components/list-items";
import { PIntro } from "../_components/p-intro";
import { PageTitle } from "../_components/page-title";
export default function PolitiqueDeConfidentialitePage() {
  return (
    <>
      {/* 1️⃣ / 🔠 ... 🆎*/}
      <HeaderWrapper>
        <PageTitle>
          Politique de{" "}
          <span
            className={cn(
              "from-orange-red to-primary-lighter bg-linear-to-r bg-clip-text text-transparent"
            )}
          >
            confidentialité
          </span>
        </PageTitle>
      </HeaderWrapper>
      <PIntro>
        Le respect de votre vie privée et de vos données personnelles fait
        partie intégrante de notre démarche. Cette page décrit ce que nous
        collectons, pourquoi, et comment vous gardez la main.
      </PIntro>
      <p className="text-foreground-dark/50 text-sm">
        Dernière mise à jour : 6 décembre 2026
      </p>
      <ListItems items={items} />
    </>
  );
}

const items = [
  {
    content: (
      <>
        <p>
          Le responsable du traitement des données personnelles collectées sur
          dev-oc.fr est <span className="text-foreground-dark/85">Dev'Oc</span>,
          groupement d'intérêt économique (GIE) immatriculé au RCS de
          Carcassonne sous le numéro 132 007 493, dont le siège social est situé
          462 chemin de Pech-Redon, 11400 Lasbordes (Aude, France). Le GIE est
          constitué par Clément Dubos et Thibaut Izard.
        </p>
        <p>
          Pour toute question relative au traitement de vos données :{" "}
          <a
            className="text-foreground-dark/85 underline"
            href="mailto:contact@dev-oc.fr"
          >
            contact@dev-oc.fr
          </a>
          . Dev'Oc n'est pas tenu de désigner un délégué à la protection des
          données (DPO) et n'en a pas désigné.
        </p>
      </>
    ),
    id: "responsable-traitement",
    title: "Responsable du traitement",
  },
  {
    content: (
      <>
        <p>
          Nous appliquons le principe de{" "}
          <span className="text-foreground-dark/85">minimisation</span> : seules
          les données strictement nécessaires à la finalité poursuivie sont
          collectées. Le site ne comporte aucun formulaire et ne vous demande
          aucune donnée pour être consulté.
        </p>
        <ul className="space-y-4">
          <LI label="Prise de contact">
            les informations que vous choisissez de nous transmettre lorsque
            vous nous écrivez, nous appelez ou réservez un rendez-vous (nom,
            adresse email, téléphone, organisation, contenu de votre demande).
          </LI>
          <LI label="Mesure d'audience et de performance">
            données techniques agrégées (pages visitées, provenance, type
            d'appareil et de navigateur, pays, temps de chargement) via Vercel
            Web Analytics et Vercel Speed Insights, sans cookie ni identifiant
            persistant.
          </LI>
          <LI label="Logs techniques">
            adresse IP et informations de connexion, conservées temporairement
            par notre hébergeur pour la sécurité du service.
          </LI>
        </ul>
      </>
    ),
    id: "donnees-collectees",
    title: "Données que nous collectons",
  },
  {
    content: (
      <ul className="space-y-4">
        <LI>Répondre aux demandes de contact et établir des devis</LI>
        <LI>Organiser les rendez-vous que vous réservez</LI>
        <LI>Gérer la relation contractuelle avec nos clients</LI>
        <LI>
          Analyser de manière agrégée la fréquentation et les performances du
          site pour l'améliorer
        </LI>
        <LI>Garantir la sécurité et la disponibilité du service</LI>
      </ul>
    ),
    id: "finalites",
    title: "Finalités du traitement",
  },
  {
    content: (
      <>
        <p>
          Conformément à l'article 6 du RGPD, les traitements reposent sur :
        </p>
        <ul className="space-y-4">
          <LI>
            <span className="text-foreground-dark/85">
              Des mesures précontractuelles
            </span>{" "}
            prises à votre demande, lorsque vous nous contactez ou réservez un
            rendez-vous
          </LI>
          <LI>
            <span className="text-foreground-dark/85">
              L'exécution d'un contrat
            </span>{" "}
            pour la relation client
          </LI>
          <LI>
            <span className="text-foreground-dark/85">
              Le respect de nos obligations légales
            </span>{" "}
            pour la conservation des pièces comptables et fiscales
          </LI>
          <LI>
            <span className="text-foreground-dark/85">
              Notre intérêt légitime
            </span>{" "}
            à mesurer l'audience de manière respectueuse et à sécuriser nos
            services
          </LI>
        </ul>
        <p>
          La communication de vos coordonnées n'est pas obligatoire, mais sans
          elles nous ne pouvons pas répondre à votre demande. Vos données ne
          font l'objet d'aucune décision automatisée ni d'aucun profilage.
        </p>
      </>
    ),
    id: "bases-legales",
    title: "Bases légales",
  },
  {
    content: (
      <ul className="space-y-4">
        <LI label="Demandes de contact sans suite">
          3 ans à compter du dernier échange, puis suppression
        </LI>
        <LI label="Données contractuelles">
          durée de la relation, puis 10 ans pour les pièces comptables (article
          L123-22 du Code de commerce)
        </LI>
        <LI label="Données d'audience">
          agrégées dès la collecte, conservées 13 mois maximum
        </LI>
        <LI label="Logs techniques">12 mois maximum</LI>
      </ul>
    ),
    id: "duree-conservation",
    title: "Durée de conservation",
  },
  {
    content: (
      <>
        <p>
          Vos données ne sont jamais vendues. Elles sont accessibles uniquement
          aux membres du GIE Dev'Oc et, le cas échéant, aux sous-traitants
          techniques strictement nécessaires :
        </p>
        <ul className="space-y-4">
          <LI>
            <span className="text-foreground-dark/85">Vercel Inc.</span>{" "}
            (hébergement du site, mesure d'audience et de performance,
            États-Unis)
          </LI>
          <LI>
            <span className="text-foreground-dark/85">OVHcloud</span>{" "}
            (hébergement de notre messagerie, France)
          </LI>
          <LI>
            <span className="text-foreground-dark/85">Cal.com</span> (prise de
            rendez-vous en ligne, États-Unis)
          </LI>
        </ul>
      </>
    ),
    id: "destinataires",
    title: "Destinataires",
  },
  {
    content: (
      <p>
        Certains de nos sous-traitants sont établis aux États-Unis. Ces
        transferts sont encadrés par les garanties prévues au chapitre V du RGPD
        : la décision d'adéquation de la Commission européenne relative au Data
        Privacy Framework (UE–États-Unis), auquel Vercel Inc. est certifiée, ou
        à défaut les clauses contractuelles types adoptées par la Commission
        européenne.
      </p>
    ),
    id: "transferts",
    title: "Transferts hors de l'Union européenne",
  },
  {
    content: (
      <>
        <p>
          Conformément aux articles 15 à 22 du RGPD et à la loi Informatique et
          Libertés du 6 janvier 1978 modifiée, vous disposez à tout moment des
          droits suivants :
        </p>
        <ul className="space-y-4">
          <LI>
            <span className="text-foreground-dark/85">Accès</span> à vos données
            personnelles
          </LI>
          <LI>
            <span className="text-foreground-dark/85">Rectification</span> des
            données inexactes
          </LI>
          <LI>
            <span className="text-foreground-dark/85">Effacement</span> (droit à
            l'oubli)
          </LI>
          <LI>
            <span className="text-foreground-dark/85">Limitation</span> du
            traitement
          </LI>
          <LI>
            <span className="text-foreground-dark/85">Portabilité</span> de vos
            données dans un format ouvert
          </LI>
          <LI>
            <span className="text-foreground-dark/85">Opposition</span> au
            traitement
          </LI>
          <LI>
            <span className="text-foreground-dark/85">
              Directives post-mortem
            </span>{" "}
            : définir le sort de vos données après votre décès
          </LI>
        </ul>
        <p>
          Pour exercer ces droits, écrivez-nous à{" "}
          <a
            className="text-foreground-dark/85 underline"
            href="mailto:contact@dev-oc.fr"
          >
            contact@dev-oc.fr
          </a>
          . Nous vous répondons dans un délai d'un mois.
        </p>
      </>
    ),
    id: "vos-droits",
    title: "Vos droits",
  },
  {
    content: (
      <>
        <p className="text-foreground-dark/60">
          Le site dev-oc.fr ne dépose aucun cookie de mesure d'audience,
          publicitaire ou de traçage. Aucun bandeau de consentement n'est donc
          nécessaire.
        </p>
        <ul className="space-y-4">
          <LI label="Mesure d'audience">
            Vercel Web Analytics et Speed Insights fonctionnent sans cookie ni
            identifiant persistant.
          </LI>
          <LI label="Sécurité">
            notre hébergeur peut déposer un cookie technique pour protéger le
            site contre les abus. Strictement nécessaire, il est exempté de
            consentement.
          </LI>
        </ul>
      </>
    ),
    id: "cookies-traceurs",
    title: "Cookies & traceurs",
  },
  {
    content: (
      <p>
        Nous mettons en œuvre les mesures techniques et organisationnelles
        appropriées pour protéger vos données : chiffrement des échanges
        (HTTPS), accès aux données restreint aux membres du GIE et
        sous-traitants présentant des garanties suffisantes.
      </p>
    ),
    id: "securite",
    title: "Sécurité",
  },
  {
    content: (
      <>
        <p>
          Si vous estimez, après nous avoir contactés, que vos droits ne sont
          pas respectés, vous pouvez introduire une réclamation auprès de la{" "}
          <span className="text-foreground-dark/85">CNIL</span> :
        </p>
        <ul className="space-y-4">
          <LI>3 place de Fontenoy — TSA 80715 — 75334 Paris Cedex 07</LI>
          <LI>
            <a
              className="text-foreground-dark underline"
              href="https://www.cnil.fr"
            >
              www.cnil.fr
            </a>
          </LI>
        </ul>
      </>
    ),
    id: "reclamation",
    title: "Réclamation",
  },
  {
    content: (
      <p className="text-foreground-dark/60">
        La présente politique de confidentialité est régie par le droit
        français. En cas de litige, les juridictions françaises seront seules
        compétentes, conformément aux règles de compétence territoriale en
        vigueur.
      </p>
    ),
    id: "droit",
    title: "Droit applicable & juridiction",
  },
  {
    content: (
      <p>
        Cette politique peut être amenée à évoluer pour suivre les évolutions
        réglementaires et techniques. La date de dernière mise à jour est
        indiquée en tête de page.
      </p>
    ),
    id: "politique",
    title: "Évolution de cette politique",
  },
];

export const metadata = pageMetadata({
  description:
    "Quelles données Dev'Oc collecte, pourquoi, combien de temps elles sont conservées et comment exercer vos droits RGPD.",
  path: "/politique-de-confidentialite",
  title: "Politique de confidentialité",
});
