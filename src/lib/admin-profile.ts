export const ADMIN_NAME = "Samuel Oluwasegun";
export const ADMIN_EMAIL = "samuel.oluwasegun@gclout.com";

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export const ADMIN_INITIALS = initials(ADMIN_NAME);
