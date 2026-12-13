import {
  Baby, Bone, Droplet, ScanLine, Scissors, Siren, Stethoscope, Zap,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/content/site";

const map = {
  scissors: Scissors, baby: Baby, droplet: Droplet, zap: Zap,
  scan: ScanLine, bone: Bone, stethoscope: Stethoscope, siren: Siren,
} satisfies Record<IconName, unknown>;

export function ServiceIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const Icon = map[name];
  return <Icon strokeWidth={1.6} {...props} />;
}
