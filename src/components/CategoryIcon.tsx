import { Zap, Flame, Droplets, Wifi, Smartphone } from 'lucide-react';
import { ProviderCategory } from '../utils/providers';

interface CategoryIconProps {
  category: ProviderCategory;
  size?: 'sm' | 'md';
}

const CATEGORY_STYLES: Record<
  ProviderCategory,
  { bg: string; text: string }
> = {
  electricity: {
    bg: 'bg-amber-500/12 dark:bg-amber-400/15',
    text: 'text-amber-700 dark:text-amber-300',
  },
  gas: {
    bg: 'bg-orange-500/12 dark:bg-orange-400/15',
    text: 'text-orange-700 dark:text-orange-300',
  },
  water: {
    bg: 'bg-sky-500/12 dark:bg-sky-400/15',
    text: 'text-sky-700 dark:text-sky-300',
  },
  internet: {
    bg: 'bg-indigo-500/12 dark:bg-indigo-400/15',
    text: 'text-indigo-700 dark:text-indigo-300',
  },
  cellular: {
    bg: 'bg-emerald-500/12 dark:bg-emerald-400/15',
    text: 'text-emerald-700 dark:text-emerald-300',
  },
};

export function CategoryIcon({ category, size = 'md' }: CategoryIconProps) {
  const style = CATEGORY_STYLES[category];
  const boxClass = size === 'sm' ? 'w-9 h-9 rounded-xl' : 'w-11 h-11 rounded-2xl';
  const iconClass = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center shrink-0 ${boxClass} ${style.bg} ${style.text}`}
    >
      {category === 'electricity' && <Zap className={iconClass} />}
      {category === 'gas' && <Flame className={iconClass} />}
      {category === 'water' && <Droplets className={iconClass} />}
      {category === 'internet' && <Wifi className={iconClass} />}
      {category === 'cellular' && <Smartphone className={iconClass} />}
    </span>
  );
}
