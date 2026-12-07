import { Zap, Flame, Droplets, Wifi, Smartphone, Trash2, Car, Ticket } from "lucide-react";
import { ProviderCategory } from "../utils/providers";

interface CategoryIconProps {
  category: ProviderCategory;
  size?: "sm" | "md";
}

const CATEGORY_STYLES: Record<ProviderCategory, { bg: string; text: string }> =
  {
    electricity: {
      bg: "bg-oneui-amber-soft",
      text: "text-oneui-amber-text",
    },
    gas: {
      bg: "bg-oneui-orange-soft",
      text: "text-oneui-orange-text",
    },
    water: {
      bg: "bg-oneui-sky-soft",
      text: "text-oneui-sky-text",
    },
    internet: {
      bg: "bg-oneui-violet-soft",
      text: "text-oneui-violet-text",
    },
    cellular: {
      bg: "bg-oneui-green-soft",
      text: "text-oneui-green-text",
    },
    sanitation: {
      bg: "bg-oneui-teal-soft",
      text: "text-oneui-teal-text",
    },
    vehicle: {
      bg: "bg-oneui-green-soft",
      text: "text-oneui-green-text",
    },
    challan: {
      bg: "bg-oneui-sky-soft",
      text: "text-oneui-sky-text",
    },
    other: {
      bg: "bg-oneui-teal-soft",
      text: "text-oneui-teal-text",
    },
  };

export function CategoryIcon({ category, size = "md" }: CategoryIconProps) {
  const style = CATEGORY_STYLES[category];
  const boxClass =
    size === "sm" ? "w-9 h-9 rounded-xl" : "w-[38px] h-[38px] rounded-[12px]";
  const iconClass = size === "sm" ? "w-4 h-4" : "w-5 h-5";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center shrink-0 ${boxClass} ${style.bg} ${style.text}`}
    >
      {category === "electricity" && <Zap className={iconClass} />}
      {category === "gas" && <Flame className={iconClass} />}
      {category === "water" && <Droplets className={iconClass} />}
      {category === "internet" && <Wifi className={iconClass} />}
      {category === "cellular" && <Smartphone className={iconClass} />}
      {category === "sanitation" && <Trash2 className={iconClass} />}
      {category === "vehicle" && <Car className={iconClass} />}
      {category === "challan" && <Ticket className={iconClass} />}
      {category === "other" && <Trash2 className={iconClass} />}
    </span>
  );
}
