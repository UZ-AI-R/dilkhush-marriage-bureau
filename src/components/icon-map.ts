import {
  BadgeCheck,
  Handshake,
  HeartHandshake,
  Heart,
  IdCard,
  Lock,
  Plane,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

// Maps string icon keys (stored in src/lib/site.ts) to Lucide icon components.
export const iconMap: Record<string, LucideIcon> = {
  id: IdCard,
  ring: HeartHandshake,
  refresh: RefreshCw,
  plane: Plane,
  shield: ShieldCheck,
  users: Users,
  heart: Heart,
  lock: Lock,
  handshake: Handshake,
  sparkles: Sparkles,
  badge: BadgeCheck,
};
