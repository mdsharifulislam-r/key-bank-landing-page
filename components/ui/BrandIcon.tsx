import {
  Bell,
  BrushCleaning,
  Building,
  CalendarDays,
  Car,
  ClipboardList,
  Clock,
  CreditCard,
  Handshake,
  House,
  KeyRound,
  Languages,
  Lock,
  MapPin,
  Nfc,
  QrCode,
  Radio,
  Sailboat,
  Share2,
  ShieldCheck,
  Smartphone,
  Star,
  Store,
  Wallet,
  Wrench,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import { cn } from "@/lib/utils";

/** Numeric keypad in the same line style as the Lucide icons (Lucide has none). */
function Keypad({ strokeWidth = 2, ...props }: LucideProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="4" y="2" width="16" height="20" rx="3" />
      <path d="M8.5 7h.01M12 7h.01M15.5 7h.01M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 15h.01M12 15h.01M15.5 15h.01M12 18.5h.01" />
    </svg>
  );
}

/**
 * Every icon the admin panel can pick. Keys are stored in the website content, so
 * never rename one; several keys may share an icon (older sections used their own names).
 * Keep in step with key-bank-mena-dashboard/src/features/website/iconLibrary.ts.
 */
const icons: Record<string, LucideIcon | typeof Keypad> = {
  // Original feature icons
  properties: Building,
  codes: QrCode,
  share: Share2,
  alerts: Bell,
  activity: ClipboardList,
  gps: MapPin,
  hardware: Nfc,
  languages: Languages,
  // Original integration icons
  qr: QrCode,
  rfid: Radio,
  nfc: Nfc,
  stripe: CreditCard,
  paypal: Wallet,
  // Added icon library
  house: House,
  car: Car,
  boat: Sailboat,
  key: KeyRound,
  tools: Wrench,
  cleaning: BrushCleaning,
  padlock: Lock,
  smartphone: Smartphone,
  handshake: Handshake,
  star: Star,
  clock: Clock,
  storefront: Store,
  calendar: CalendarDays,
  shield: ShieldCheck,
  keypad: Keypad,
};

export function BrandIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? KeyRound;
  return <Icon className={cn("h-5 w-5", className)} strokeWidth={1.75} aria-hidden="true" />;
}

/** The icon on KeyBank's gold tile, used wherever the admin picks an icon. */
export function BrandIconTile({ name, size = "md" }: { name: string; size?: "sm" | "md" }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center bg-cream text-brown ring-1 ring-primary-500/25",
        size === "md" ? "h-12 w-12 rounded-2xl" : "h-9 w-9 rounded-xl",
      )}
    >
      <BrandIcon name={name} className={size === "md" ? "h-5 w-5" : "h-[18px] w-[18px]"} />
    </span>
  );
}
