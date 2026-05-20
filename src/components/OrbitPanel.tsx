import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import type { OrbitPanelData } from "../content/portfolio";
import { BrandIcon } from "./BrandIcon";

type OrbitPanelProps = {
  panel: OrbitPanelData;
  isPriority: boolean;
};

type BubbleStyle = CSSProperties & Record<`--${string}`, string>;

export function OrbitPanel({ panel, isPriority }: OrbitPanelProps) {
  return (
    <motion.article
      className={`orbit-panel ${isPriority ? "is-priority" : ""}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <div className="orbit-panel__top">
        <span>{panel.eyebrow}</span>
        <h3>{panel.title}</h3>
        <p>{panel.description}</p>
      </div>

      <div className="orbit-field">
        {panel.nodes.map((node) => {
          const bubbleStyle: BubbleStyle = {
            left: `${node.x}%`,
            top: `${node.y}%`,
            "--bubble-size": `${node.size}rem`,
            "--bubble-delay": `${node.delay}s`,
            "--bubble-duration": `${node.duration}s`,
            "--bubble-drift": `${node.drift}px`,
          };

          return (
            <span
              key={`${panel.title}-${node.label}`}
              className={`bubble-node bubble-node--${node.tone ?? "accent"} bubble-node--shape-${node.shape}`}
              style={bubbleStyle}
            >
              <BrandIcon className="bubble-node__icon" icon={node.icon} title={node.label} />
              <span className="bubble-node__label">{node.label}</span>
            </span>
          );
        })}
      </div>

      <p className="orbit-panel__footer">{panel.footer}</p>
    </motion.article>
  );
}
