// Brand mark: a full moon (3 AM) with a bone across it.
// Colours come from tokens so the mark works on dark and on the ember footer.
export function LogoMark({ size = 40, className = "" }) {
  return (
    <svg className={`logo__mark ${className}`} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="22" fill="var(--logo-moon, var(--color-moon))" />
      <circle cx="14.5" cy="14" r="3.2" fill="var(--logo-crater, var(--color-ink-3))" opacity="0.35" />
      <circle cx="35" cy="33.5" r="2.6" fill="var(--logo-crater, var(--color-ink-3))" opacity="0.35" />
      <circle cx="15" cy="32" r="1.8" fill="var(--logo-crater, var(--color-ink-3))" opacity="0.35" />
      <g transform="rotate(-35 24 24)" fill="var(--logo-club, var(--color-paper))"><rect x="12.5" y="21.2" width="23" height="5.6" rx="1.5" /><circle cx="12.6" cy="20.4" r="3.9" /><circle cx="12.6" cy="27.6" r="3.9" /><circle cx="35.4" cy="20.4" r="3.9" /><circle cx="35.4" cy="27.6" r="3.9" /></g>
    </svg>
  );
}

export default function Logo({ size = 34 }) {
  return (
    <span className="logo">
      <LogoMark size={size} />
      <span className="logo__word">
        <span className="logo__top">Half Minute</span>
        <span className="logo__bottom">Cinema</span>
      </span>
    </span>
  );
}
