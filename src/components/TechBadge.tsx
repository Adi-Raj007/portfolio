import type { IconTag } from "../content/portfolio";
import { BrandIcon } from "./BrandIcon";

type TechBadgeProps = {
  tag: IconTag;
  tone?: "soft" | "solid";
};

export function TechBadge({ tag, tone = "soft" }: TechBadgeProps) {
  return (
    <span className={`tech-badge tech-badge--${tone}`}>
      <BrandIcon className="tech-badge__icon" icon={tag.icon} title={tag.label} />
      <span>{tag.label}</span>
    </span>
  );
}
