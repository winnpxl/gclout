import type { IconProps } from "@phosphor-icons/react";
import { HouseIcon } from "@phosphor-icons/react/dist/ssr/House";
import { UsersIcon as PhosphorUsersIcon } from "@phosphor-icons/react/dist/ssr/Users";
import { ChatCircleDotsIcon } from "@phosphor-icons/react/dist/ssr/ChatCircleDots";
import { FeatherIcon } from "@phosphor-icons/react/dist/ssr/Feather";
import { ChartPieIcon } from "@phosphor-icons/react/dist/ssr/ChartPie";
import { GearSixIcon } from "@phosphor-icons/react/dist/ssr/GearSix";
import { LifebuoyIcon } from "@phosphor-icons/react/dist/ssr/Lifebuoy";

export interface NavIconProps extends IconProps { filled?: boolean; }

export function HomeIcon({ filled = false, size = 24, ...props }: NavIconProps) {
  return <HouseIcon size={size} aria-hidden="true" {...props} weight={filled ? "fill" : "regular"} />;
}

export function UsersIcon({ filled = false, size = 24, ...props }: NavIconProps) {
  return <PhosphorUsersIcon size={size} aria-hidden="true" {...props} weight={filled ? "fill" : "regular"} />;
}

export function MessagesIcon({ filled = false, size = 24, ...props }: NavIconProps) {
  return <ChatCircleDotsIcon size={size} aria-hidden="true" {...props} weight={filled ? "fill" : "regular"} />;
}

export function ContentIcon({ filled = false, size = 24, ...props }: NavIconProps) {
  return <FeatherIcon size={size} aria-hidden="true" {...props} weight={filled ? "fill" : "regular"} />;
}

export function ReportIcon({ filled = false, size = 24, ...props }: NavIconProps) {
  return <ChartPieIcon size={size} aria-hidden="true" {...props} weight={filled ? "fill" : "regular"} />;
}

export function SettingsIcon({ filled = false, size = 24, ...props }: NavIconProps) {
  return <GearSixIcon size={size} aria-hidden="true" {...props} weight={filled ? "fill" : "regular"} />;
}

export function HelpIcon({ filled = false, size = 24, ...props }: NavIconProps) {
  return <LifebuoyIcon size={size} aria-hidden="true" {...props} weight={filled ? "fill" : "regular"} />;
}
