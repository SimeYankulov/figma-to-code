import clsx from "clsx";

import { token } from "../../design-system";
import { PricingCardPanel } from "../pricing-card/PricingCard";

const HEADER_LOGO =
  "https://www.figma.com/api/mcp/asset/afafe897-c248-4a09-b196-e6ff6d3d24b2";
const FOOTER_LOGO =
  "https://www.figma.com/api/mcp/asset/597053ef-33e0-47a8-ac2b-c1a9857faab9";
const SOCIAL_ICONS = [
  {
    alt: "X logo",
    src: "https://www.figma.com/api/mcp/asset/9f1d4acc-757d-4d83-8c85-f65ec6e993cb",
  },
  {
    alt: "Instagram logo",
    src: "https://www.figma.com/api/mcp/asset/40cd5c1d-bc21-429d-9f0e-4446eb2155b9",
  },
  {
    alt: "YouTube logo",
    src: "https://www.figma.com/api/mcp/asset/3e74bd6f-675b-4ae3-9acf-ec7c5ad3a2fc",
  },
  {
    alt: "LinkedIn logo",
    src: "https://www.figma.com/api/mcp/asset/3b1406fb-09a5-436d-9ab4-b734f786f7dc",
  },
];

const NAV_ITEMS = [
  "Products",
  "Solutions",
  "Community",
  "Resources",
  "Pricing",
  "Contact",
  "Link",
];

const FOOTER_COLUMNS = [
  {
    title: "Use cases",
    items: [
      "UI design",
      "UX design",
      "Wireframing",
      "Diagramming",
      "Brainstorming",
      "Online whiteboard",
      "Team collaboration",
    ],
  },
  {
    title: "Explore",
    items: [
      "Design",
      "Prototyping",
      "Development features",
      "Design systems",
      "Collaboration features",
      "Design process",
      "FigJam",
    ],
  },
  {
    title: "Resources",
    items: [
      "Blog",
      "Best practices",
      "Colors",
      "Color wheel",
      "Support",
      "Developers",
      "Resource library",
    ],
  },
];

const Header = () => (
  <header className={clsx("w-full", token("surface.header"))}>
    <div className="mx-auto flex w-full max-w-[1200px] items-center gap-6 px-8 py-6">
      <img
        alt="Figma logo"
        src={HEADER_LOGO}
        className="h-[35px] w-10 object-contain"
        loading="lazy"
      />
      <nav className="flex flex-1 flex-wrap items-center gap-2">
        {NAV_ITEMS.map((item, index) => (
          <button
            key={item}
            className={clsx(
              "rounded-[8px] px-4 py-2 text-base leading-none transition-colors",
              index === 0
                ? clsx(
                    token("color.background.pill.active"),
                    token("color.text.primary-on-light")
                  )
                : token("color.text.primary-on-light")
            )}
            aria-current={index === 0 ? "page" : undefined}
          >
            {item}
          </button>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <button
          className={clsx(
            "rounded-[8px] px-4 py-2 text-base leading-none",
            token("color.background.button.secondary"),
            token("color.text.button.secondary")
          )}
        >
          Sign in
        </button>
        <button
          className={clsx(
            "rounded-[8px] px-4 py-2 text-base leading-none",
            token("color.background.button.dark"),
            token("color.text.button.on-dark")
          )}
        >
          Register
        </button>
      </div>
    </div>
  </header>
);

const Hero = () => (
  <section className={clsx("w-full text-center", token("surface.hero"))}>
    <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-4 px-6 py-40">
      <h1
        className={clsx(
          "text-[72px] font-bold leading-[1.2] tracking-[-2.16px]",
          token("color.text.primary-on-light")
        )}
      >
        Title
      </h1>
      <p
        className={clsx(
          "text-[32px] font-normal leading-[1.2]",
          token("color.text.secondary-on-light")
        )}
      >
        Subtitle
      </p>
    </div>
  </section>
);

const Footer = () => (
  <footer className={clsx("w-full", token("surface.footer"))}>
    <div className="mx-auto flex w-full max-w-[1200px] flex-wrap gap-8 px-8 py-16">
      <div className="flex min-w-[240px] flex-col gap-6">
        <img
          alt="Figma logo"
          src={FOOTER_LOGO}
          className="h-[35px] w-[24px] object-contain"
          loading="lazy"
        />
        <div className="flex items-center gap-4">
          {SOCIAL_ICONS.map((icon) => (
            <img
              key={icon.alt}
              src={icon.src}
              alt={icon.alt}
              className="h-6 w-6 object-contain"
              loading="lazy"
            />
          ))}
        </div>
      </div>
      {FOOTER_COLUMNS.map((column) => (
        <div key={column.title} className="flex min-w-[240px] flex-col gap-3">
          <p
            className={clsx(
              "text-base font-semibold",
              token("color.text.primary-on-light")
            )}
          >
            {column.title}
          </p>
          <ul className="space-y-3">
            {column.items.map((item) => (
              <li
                key={item}
                className={clsx(
                  "text-base leading-[1.4]",
                  token("color.text.primary-on-light")
                )}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </footer>
);

const PricingSection = () => (
  <section className={clsx("w-full", token("surface.hero"))}>
    <div className="mx-auto flex max-w-[1200px] justify-center px-6 pb-24">
      <PricingCardPanel />
    </div>
  </section>
);

export const AboutPage = () => (
  <div className={clsx("flex min-h-screen flex-col", token("color.background.page"))}>
    <Header />
    <Hero />
    <PricingSection />
    <Footer />
  </div>
);

export default AboutPage;
