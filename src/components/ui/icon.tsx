import type { ReactNode } from "react";
import {
  ArrowRight,
  Box,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Droplet,
  Flame,
  Flower,
  Gift,
  Heart,
  Info,
  LayoutGrid,
  Leaf,
  ListFilter,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  RotateCcw,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Trash,
  Truck,
  User,
  X,
  type LucideProps,
} from "lucide-react";

const icons = {
  "arrow-right": ArrowRight,
  box: Box,
  check: Check,
  "chevron-down": ChevronDown,
  "chevron-left": ChevronLeft,
  "chevron-right": ChevronRight,
  clock: Clock,
  droplet: Droplet,
  flame: Flame,
  flower: Flower,
  gift: Gift,
  heart: Heart,
  info: Info,
  "layout-grid": LayoutGrid,
  leaf: Leaf,
  "list-filter": ListFilter,
  lock: Lock,
  mail: Mail,
  "map-pin": MapPin,
  menu: Menu,
  "message-circle": MessageCircle,
  minus: Minus,
  phone: Phone,
  plus: Plus,
  "rotate-ccw": RotateCcw,
  search: Search,
  "shopping-bag": ShoppingBag,
  sparkles: Sparkles,
  star: Star,
  trash: Trash,
  truck: Truck,
  user: User,
  x: X,
};

export type IconName = keyof typeof icons;

interface IconProps extends LucideProps {
  name: IconName;
}

export const Icon = ({ name, ...props }: IconProps): ReactNode => {
  const LucideIcon = icons[name];

  return <LucideIcon aria-hidden="true" strokeWidth={1.5} {...props} />;
};
