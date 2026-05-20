import { motion } from "framer-motion";
import { roleModes, type RoleId } from "../content/portfolio";

type ModeSwitcherProps = {
  activeMode: RoleId;
  onChange: (mode: RoleId) => void;
};

const roleOrder: RoleId[] = ["backend", "genai", "analyst"];

export function ModeSwitcher({ activeMode, onChange }: ModeSwitcherProps) {
  return (
    <div className="mode-switcher">
      <div className="mode-switcher__label">
        <span>Role focus</span>
        <p>Switch modes to retune the project order, stack emphasis, and color system.</p>
      </div>

      <div className="mode-switcher__grid">
        {roleOrder.map((roleId) => {
          const role = roleModes[roleId];
          const isActive = roleId === activeMode;

          return (
            <motion.button
              key={roleId}
              className={`mode-chip ${isActive ? "is-active" : ""}`}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              onClick={() => onChange(roleId)}
              type="button"
              aria-pressed={isActive}
            >
              <strong>{role.label}</strong>
              <span>{role.accentLabel}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
