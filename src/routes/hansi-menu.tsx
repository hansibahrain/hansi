import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/hansi-logo.png";
import signatureDogs from "@/assets/menu-card/1-signature-dogs.jpg";
import cornDogs from "@/assets/menu-card/2-corn-dogs.jpg";
import addOns from "@/assets/menu-card/3-add-ons.jpg";
import drinks from "@/assets/menu-card/4-drinks.jpg";
import { getCateringLink, getOrderLink } from "@/lib/hansi";
import { useTranslation } from "@/lib/i18n/use-translation";
import { AnchorButton } from "@/components/hansi/bits";

export const Route = createFileRoute("/hansi-menu")({
  head: () => ({
    meta: [
      { title: "HANSI Menu — Signature Dogs, Korean Corn Dogs & Drinks" },
      {
        name: "description",
        content:
          "The full HANSI menu: signature dogs, Korean corn dogs, add-ons and drinks, in English and Arabic.",
      },
      { property: "og:title", content: "The HANSI menu" },
      {
        property: "og:description",
        content: "Signature dogs, Korean corn dogs, add-ons and drinks.",
      },
    ],
  }),
  component: HansiMenu,
});

/** The printed menu, page by page. The art is already bilingual. */
const pages = [
  { src: signatureDogs, alt: "HANSI signature dogs" },
  { src: cornDogs, alt: "HANSI Korean corn dogs and combos" },
  { src: addOns, alt: "HANSI add-ons, extra toppings, sauces and sides" },
  { src: drinks, alt: "HANSI drinks" },
];

function HansiMenu() {
  const { t, lang } = useTranslation();

  return (
    <section className="mx-auto max-w-2xl px-4 pt-8 pb-16">
      <div className="text-center">
        <img
          src={logo}
          alt="HANSI logo"
          width={1000}
          height={868}
          className="mx-auto w-32"
          loading="eager"
        />
        <h1 className="mt-3 text-4xl leading-[0.9] uppercase sm:text-5xl">
          {t("hansiMenu.title")}
        </h1>
        <p className="mt-2 font-display text-sm uppercase tracking-wide text-secondary">
          {t("hansiMenu.titleAr")}
        </p>
      </div>

      {/* No scroll-reveal: this page is opened from a QR code at the cart, so
          every page of the menu has to paint immediately. */}
      <div className="mt-6 grid gap-5">
        {pages.map((page, i) => (
          <img
            key={page.alt}
            src={page.src}
            alt={page.alt}
            width={1080}
            height={1920}
            loading={i === 0 ? "eager" : "lazy"}
            className="pop w-full rounded-3xl"
          />
        ))}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <AnchorButton href={getOrderLink(lang)} size="lg" tone="ketchup">
          {t("hansiMenu.order")}
        </AnchorButton>
        <AnchorButton href={getCateringLink(lang)} size="lg" tone="cream">
          {t("hansiMenu.catering")}
        </AnchorButton>
      </div>
    </section>
  );
}
