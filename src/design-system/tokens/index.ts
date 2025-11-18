const TOKENS = {
  "color.background.page": "bg-white",
  "surface.header": "bg-white border-b border-[#d9d9d9]",
  "surface.footer": "bg-white border-t border-[#d9d9d9]",
  "surface.hero": "bg-[#f5f5f5]",
  "surface.pricing-card": "bg-white border border-[#d9d9d9]",
  "color.text.primary-on-light": "text-[#1e1e1e]",
  "color.text.secondary-on-light": "text-[#757575]",
  "color.text.caption": "text-[#757575] text-sm",
  "color.background.pill.active": "bg-[#f5f5f5]",
  "color.background.button.secondary": "bg-[#e3e3e3] border border-[#767676]",
  "color.text.button.secondary": "text-[#1e1e1e]",
  "color.background.button.dark": "bg-[#2c2c2c]",
  "color.text.button.on-dark": "text-[#f5f5f5]",
  "color.icon.muted": "text-[#b5b5b5]",
} as const;

export type TokenName = keyof typeof TOKENS;

export const token = (name: TokenName): string => TOKENS[name];
