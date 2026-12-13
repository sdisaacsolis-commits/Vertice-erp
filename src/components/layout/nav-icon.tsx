import {
  BarChart3,
  Boxes,
  Building2,
  FileText,
  HandCoins,
  House,
  Mail,
  Package,
  ReceiptText,
  ShoppingCart,
  Store,
  Truck,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "./navigation";

const ICONS: Record<IconName, LucideIcon> = {
  home: House,
  pos: Store,
  sales: ShoppingCart,
  customers: UserRound,
  receivables: HandCoins,
  invoice: FileText,
  purchases: ReceiptText,
  suppliers: Truck,
  payables: Wallet,
  catalog: Package,
  inventory: Boxes,
  reports: BarChart3,
  company: Building2,
  users: Users,
  mail: Mail,
};

export function NavIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = ICONS[name];
  return <Icon className={className} aria-hidden="true" strokeWidth={1.8} />;
}
