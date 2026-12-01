import {
  AirVent,
  ArrowDownToLine,
  ArrowLeftRight,
  ArrowUpFromLine,
  BedDouble,
  Building2,
  CarFront,
  House,
  Luggage,
  PackageOpen,
  Sparkles,
  Truck,
  Unplug,
  UtensilsCrossed,
  Warehouse,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "../data/site";

const icons: Record<IconName, LucideIcon> = {
  house: House,
  office: Building2,
  luggage: Luggage,
  kitchen: UtensilsCrossed,
  loading: ArrowUpFromLine,
  unloading: ArrowDownToLine,
  unpacking: PackageOpen,
  storage: Warehouse,
  bed: BedDouble,
  "ac-on": AirVent,
  "ac-off": Unplug,
  "ac-shift": AirVent,
  "ac-clean": Sparkles,
  "ac-fix": Wrench,
  "ac-trade": ArrowLeftRight,
  car: CarFront,
  truck: Truck,
};

export function ServiceIcon({ name, size = 26 }: { name: IconName; size?: number }) {
  const Icon = icons[name];
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />;
}
