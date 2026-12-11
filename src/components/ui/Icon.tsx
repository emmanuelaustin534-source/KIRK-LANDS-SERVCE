import {
  ArrowRight,
  BadgeCheck,
  Baby,
  Briefcase,
  CalendarCheck,
  Car,
  Check,
  Clock,
  HandHeart,
  KeyRound,
  Luggage,
  MapPin,
  PartyPopper,
  Plane,
  Sparkles,
  UserRoundCheck,
  Users,
  Zap,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

const icons = {
  "arrow-right": ArrowRight,
  "badge-check": BadgeCheck,
  baby: Baby,
  briefcase: Briefcase,
  "calendar-check": CalendarCheck,
  car: Car,
  check: Check,
  clock: Clock,
  "hand-heart": HandHeart,
  "key-round": KeyRound,
  luggage: Luggage,
  "map-pin": MapPin,
  "party-popper": PartyPopper,
  plane: Plane,
  sparkles: Sparkles,
  "user-round-check": UserRoundCheck,
  users: Users,
  zap: Zap,
} satisfies Record<string, ComponentType<LucideProps>>;

export type IconName = keyof typeof icons;

interface IconProps extends LucideProps {
  name: IconName;
}

/** Looks up a lucide icon by the string name used in the data files. */
export function Icon({ name, ...props }: IconProps) {
  const Component = icons[name];
  return <Component aria-hidden="true" {...props} />;
}
