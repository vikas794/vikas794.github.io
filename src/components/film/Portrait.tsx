// The human layer (DESIGN.md section 3): one cut-out, behind the content,
// swapped with the theme. Never an avatar, circle or card.
function Pic({ theme }: { theme: "night" | "day" }) {
  const b = `/media/portrait-${theme}`;
  return (
    <picture className={`fm-portrait-pic fm-portrait-${theme}`}>
      <source type="image/avif" srcSet={`${b}-640.avif 640w, ${b}-1200.avif 1200w`} sizes="(min-width: 768px) 560px, 80vw" />
      <source type="image/webp" srcSet={`${b}-640.webp 640w, ${b}-1200.webp 1200w`} sizes="(min-width: 768px) 560px, 80vw" />
      <img src={`${b}-1200.webp`} alt="Vikas Jaiswal" width={1752} height={2150} loading="lazy" decoding="async" />
    </picture>
  );
}

export default function Portrait() {
  return (
    <div className="fm-portrait">
      <Pic theme="night" />
      <Pic theme="day" />
    </div>
  );
}
