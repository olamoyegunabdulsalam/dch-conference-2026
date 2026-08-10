import { FiUser } from "react-icons/fi";

/**
 * Renders a styled placeholder wherever a real photo/asset hasn't been
 * supplied yet. Swap the `image` prop on the calling component for a
 * real URL/import once assets are available — this component can then
 * be removed from that spot entirely.
 */
export default function ImagePlaceholder({ label, className = "" }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0B1F45] to-[#0A1730] text-white/40 ${className}`}
      role="img"
      aria-label={label || "Image placeholder"}
    >
      <FiUser className="text-4xl" aria-hidden="true" />
      {label && (
        <span className="px-3 text-center text-[11px] font-medium uppercase tracking-wide text-white/30">
          {label}
        </span>
      )}
    </div>
  );
}
