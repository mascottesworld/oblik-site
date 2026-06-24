export default function Logo() {
  return (
    <>
      <svg width="28" height="28" viewBox="0 0 30 30" fill="none" aria-hidden="true">
        <rect x="1" y="1" width="28" height="28" rx="8" stroke="rgba(255,255,255,.22)" />
        <path d="M9 21 L18 9" stroke="#7B61FF" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="9" cy="21" r="2.6" fill="#fff" />
        <circle cx="18" cy="9" r="2.6" fill="#A992FF" />
      </svg>
      OBLIK<span className="dot">.</span>
    </>
  );
}
