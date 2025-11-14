const listItems = [
  "List item",
  "List item",
  "List item",
  "List item",
  "List item",
];

export const PricingCard = (): JSX.Element => {
  return (
    <article
      className="flex flex-col w-[300px] items-center gap-[var(--size-space-600)] pt-[var(--size-space-800)] pr-[var(--size-space-800)] pb-[var(--size-space-800)] pl-[var(--size-space-800)] relative bg-color-background-default-default rounded-[var(--size-radius-200)] overflow-hidden border border-solid border-color-border-default-default"
      data-model-id="2:243"
      aria-labelledby="pricing-title"
    >
      <div className="flex flex-col items-center justify-end gap-[var(--size-space-400)] relative self-stretch w-full flex-[0_0_auto]">
        <div className="flex w-[149px] h-[29px] items-start relative">
          <h2
            id="pricing-title"
            className="relative flex-1 mt-[-1.00px] font-heading font-[number:var(--heading-font-weight)] text-color-text-default-default text-[length:var(--heading-font-size)] text-center tracking-[var(--heading-letter-spacing)] leading-[var(--heading-line-height)] [font-style:var(--heading-font-style)]"
          >
            Title
          </h2>
        </div>

        <div className="inline-flex items-end justify-center relative flex-[0_0_auto]">
          <div className="inline-flex items-start relative flex-[0_0_auto]">
            <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-color-text-default-default text-2xl tracking-[-0.48px] leading-6 whitespace-nowrap">
              $
            </span>

            <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-color-text-default-default text-5xl tracking-[-0.96px] leading-[48px] whitespace-nowrap">
              50
            </span>
          </div>

          <span className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-color-text-default-default text-sm tracking-[0] leading-[25.2px] whitespace-nowrap">
            / mo
          </span>
        </div>

        <ul className="flex flex-col items-start gap-[var(--size-space-300)] relative self-stretch w-full flex-[0_0_auto]">
          {listItems.map((item, index) => (
            <li key={index} className="relative w-[89px] h-[22px]">
              <div className="absolute w-full h-full top-0 left-0 flex items-center justify-center font-body-base font-[number:var(--body-base-font-weight)] text-color-text-default-secondary text-[length:var(--body-base-font-size)] tracking-[var(--body-base-letter-spacing)] leading-[var(--body-base-line-height)] whitespace-nowrap [font-style:var(--body-base-font-style)]">
                {item}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <button
        className="all-[unset] box-border flex items-center justify-center gap-[var(--size-space-200)] pt-[var(--size-space-300)] pr-[var(--size-space-300)] pb-[var(--size-space-300)] pl-[var(--size-space-300)] relative self-stretch w-full flex-[0_0_auto] bg-color-background-brand-default rounded-[var(--size-radius-200)] overflow-hidden border border-solid border-color-border-brand-default"
        type="button"
        aria-label="Select pricing plan"
      >
        <span className="relative w-fit mt-[-1.00px] font-single-line-body-base font-[number:var(--single-line-body-base-font-weight)] text-blue-400 text-[length:var(--single-line-body-base-font-size)] tracking-[var(--single-line-body-base-letter-spacing)] leading-[var(--single-line-body-base-line-height)] whitespace-nowrap [font-style:var(--single-line-body-base-font-style)]">
          Button
        </span>
      </button>
    </article>
  );
};
