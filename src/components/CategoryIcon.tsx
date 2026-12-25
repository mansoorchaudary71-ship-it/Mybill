import { Zap } from "lucide-react";
import { ProviderCategory } from "../utils/providers";
export function CategoryIcon({ size = "md" }: { category: ProviderCategory; size?: "sm" | "md" }) {
  const boxClass = size === "sm" ? "w-9 h-9 rounded-xl" : "w-[38px] h-[38px] rounded-[12px]";
  const iconClass = size === "sm" ? "w-4 h-4" : "w-5 h-5";
  return (<span aria-hidden="true" className={`inline-flex items-center justify-center shrink-0 ${boxClass} bg-oneui-amber-soft text-oneui-amber-text`}><Zap className={iconClass} /></span>);
}
