import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/hansi-logo.png";
import { EMAIL, WHATSAPP_NUMBER, getCateringLink } from "@/lib/hansi";
import { useTranslation } from "@/lib/i18n/use-translation";
import { Sticker } from "@/components/hansi/bits";

export const Route = createFileRoute("/links")({
  head: () => ({
    meta: [
      { title: "HANSI — All Our Links | كل روابط هانزي" },
      {
        name: "description",
        content:
          "The HANSI menu, Instagram, event bookings, WhatsApp and email — every HANSI link in one place.",
      },
      { property: "og:title", content: "HANSI — All our links" },
      {
        property: "og:description",
        content: "The menu, Instagram, event bookings, WhatsApp and email.",
      },
    ],
  }),
  component: Links,
});

type Item = {
  label: string;
  /** Arabic shown under the English, since this page serves both languages. */
  labelAr: string;
  note?: string;
  href?: string;
  to?: string;
  tone: "mustard" | "ketchup" | "cream";
  emoji: string;
};

function useItems(): Item[] {
  return [
    {
      label: "Hansi Menu",
      labelAr: "قائمة هانزي",
      to: "/hansi-menu",
      tone: "mustard",
      emoji: "🌭",
    },
    {
      label: "Follow on Instagram",
      labelAr: "تابعنا على إنستغرام",
      note: "@hansi.bh",
      href: "https://instagram.com/hansi.bh",
      tone: "cream",
      emoji: "📸",
    },
    {
      label: "Rate your experience",
      labelAr: "قيّم تجربتك",
      to: "/feedback",
      tone: "cream",
      emoji: "⭐",
    },
    { label: "Our website", labelAr: "موقعنا", to: "/", tone: "cream", emoji: "🏠" },
    {
      label: "WhatsApp us",
      labelAr: "راسلنا على واتساب",
      note: "+973 3451 6681",
      href: `https://wa.me/${WHATSAPP_NUMBER}`,
      tone: "cream",
      emoji: "💬",
    },
    {
      label: "Email us",
      labelAr: "راسلنا بالإيميل",
      note: EMAIL,
      href: `mailto:${EMAIL}`,
      tone: "cream",
      emoji: "✉️",
    },
    {
      label: "Book HANSI for your event",
      labelAr: "احجز هانزي لفعاليتك",
      to: "/catering",
      tone: "mustard",
      emoji: "🎉",
    },
  ];
}

const toneMap = {
  mustard: "bg-primary text-primary-foreground",
  ketchup: "bg-secondary text-secondary-foreground",
  cream: "bg-card text-foreground",
};

function Row({ item }: { item: Item }) {
  const inner = (
    <>
      <span aria-hidden="true" className="text-2xl">
        {item.emoji}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-lg uppercase leading-tight tracking-wide sm:text-2xl">
          {item.label}
        </span>
        <span
          className="mt-0.5 block font-arabic text-sm font-bold leading-tight opacity-80"
          dir="rtl"
        >
          {item.labelAr}
        </span>
        {item.note ? (
          <span className="mt-0.5 block text-xs font-semibold opacity-70">{item.note}</span>
        ) : null}
      </span>
      <span aria-hidden="true" className="font-display text-lg">
        →
      </span>
    </>
  );

  const className = `pop press flex w-full items-center gap-4 rounded-3xl px-5 py-4 text-start hover:-rotate-1 ${toneMap[item.tone]}`;

  if (item.to) {
    return (
      <Link to={item.to} className={className}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={item.href} target="_blank" rel="noreferrer" className={className}>
      {inner}
    </a>
  );
}

function Links() {
  const { t, lang } = useTranslation();
  const items = useItems();
  const cateringLink = getCateringLink(lang);

  return (
    <section className="mx-auto max-w-xl px-4 pt-10 pb-20">
      <div className="text-center">
        <img
          src={logo}
          alt="HANSI logo"
          width={1000}
          height={868}
          className="animate-float mx-auto w-44"
        />
        <div className="mt-2">
          <Sticker className="bg-secondary text-secondary-foreground">{t("links.sticker")}</Sticker>
        </div>
        <h1 className="mt-4 text-5xl leading-[0.85] uppercase sm:text-6xl">{t("links.title")}</h1>
        <p className="mt-2 font-arabic text-2xl font-bold" dir="rtl">
          كل روابطنا
        </p>
        <p className="mt-3 text-muted-foreground">{t("links.body")}</p>
        <p className="mt-1 font-arabic text-sm text-muted-foreground" dir="rtl">
          القائمة، إنستغرام، حجز الفعاليات، وطرق التواصل معنا.
        </p>
      </div>

      <div className="mt-8 grid gap-3">
        {/* No scroll-reveal here: this page is opened from a QR code, so every
            row has to be on screen the moment the page paints. */}
        {items.map((item) => (
          <Row key={item.label} item={item} />
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-muted-foreground">
        {t("links.footer")}{" "}
        <a href={cateringLink} target="_blank" rel="noreferrer" className="underline">
          {t("links.footerCta")}
        </a>
      </p>
    </section>
  );
}
