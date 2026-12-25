export default function BrandMark({ light = false, footer = false }) {
  return (
    <a
      className={`brand-mark${light ? " brand-mark--light" : ""}${footer ? " brand-mark--footer" : ""}`}
      href="#home"
      aria-label="Coastal Haven Guesthouse — home"
    >
      <svg className="brand-mark__symbol" viewBox="0 0 42 42" fill="none" aria-hidden="true">
        <circle cx="21" cy="21" r="19.25" stroke="currentColor" strokeWidth="1.2" />
        <path d="M10 25c3.1-2.45 6.2-2.45 9.3 0 3.1 2.45 6.2 2.45 9.3 0 1.2-.95 2.4-1.55 3.6-1.8" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        <path d="M11.5 30c2.6-1.95 5.2-1.95 7.8 0 2.6 1.95 5.2 1.95 7.8 0" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
        <path d="M20.8 10.5v9M16.6 14.3l4.2-3.8 4.3 3.8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="brand-mark__type">
        <span className="brand-mark__name">Coastal Haven</span>
        <span className="brand-mark__descriptor">{footer ? "GUESTHOUSE · PUDUCHERRY" : "GUESTHOUSE · PUDUCHERRY"}</span>
      </span>
    </a>
  );
}
