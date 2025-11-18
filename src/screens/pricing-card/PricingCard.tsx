import clsx from "clsx";

import { token } from "../../design-system";
import { PrimaryButton } from "../../components/PrimaryButton";

const FEATURES = ["List item", "List item", "List item", "List item", "List item"];

export const PricingCardPanel = () => (
  <section
    className={clsx(
      "flex w-[300px] flex-col items-center gap-6 rounded-[8px] p-8 shadow-[0_1px_2px_rgba(0,0,0,0.08)]",
      token("surface.pricing-card")
    )}
  >
    <header className="flex w-full flex-col items-center gap-4">
      <h1
        className={clsx(
          "text-center text-[24px] font-semibold leading-[1.2] tracking-[-0.48px]",
          token("color.text.primary-on-light")
        )}
      >
        Title
      </h1>
      <div className="flex flex-col items-center gap-1">
        <div className="flex items-end gap-1">
          <span
            className={clsx(
              "text-[24px] font-bold leading-none tracking-[-0.48px]",
              token("color.text.primary-on-light")
            )}
          >
            $
          </span>
          <span
            className={clsx(
              "text-[48px] font-bold leading-none tracking-[-0.96px]",
              token("color.text.primary-on-light")
            )}
          >
            50
          </span>
          <span
            className={clsx(
              "text-sm font-normal leading-[1.8]",
              token("color.text.secondary-on-light")
            )}
          >
            / mo
          </span>
        </div>
      </div>
    </header>

    <ul className="w-full space-y-3 text-left">
      {FEATURES.map((feature, index) => (
        <li
          key={`${feature}-${index}`}
          className={clsx(
            "list-disc ps-6 text-base leading-[1.4]",
            token("color.text.secondary-on-light")
          )}
        >
          {feature}
        </li>
      ))}
    </ul>

    <PrimaryButton>Button</PrimaryButton>
  </section>
);

export const PricingCard = () => {
  return (
    <main
      className={clsx(
        "flex min-h-screen w-full items-center justify-center p-6",
        token("color.background.page")
      )}
    >
      <PricingCardPanel />
    </main>
  );
};

export default PricingCard;
