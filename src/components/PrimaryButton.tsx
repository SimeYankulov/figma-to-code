import clsx from "clsx";
import { ButtonHTMLAttributes, ReactNode } from "react";

import { token } from "../design-system";

type PrimaryButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children?: ReactNode;
};

export const PrimaryButton = ({
  children = "Button",
  className,
  type = "button",
  ...props
}: PrimaryButtonProps) => {
  return (
    <button
      type={type}
      className={clsx(
        "w-full rounded-[8px] px-4 py-3 text-base font-normal leading-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black/20",
        token("color.background.button.dark"),
        token("color.text.button.on-dark"),
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default PrimaryButton;
