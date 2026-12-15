import { useEffect, useState } from "react";

type Theme = "night" | "day";

// The human layer (DESIGN.md section 3): one cut-out, behind the content.
// One <picture> so only one image downloads: the sources pick night or day by
// the device scheme at parse time. A manual theme choice that disagrees with
// the device swaps the sources after hydration.
function forcedTheme(): Theme | null {
  const c = document.documentElement.classList;
  return c.contains("dark") ? "night" : c.contains("light") ? "day" : null;
}

function Sources({ theme, media }: { theme: Theme; media?: string }) {
  const b = `/media/portrait-${theme}`;
  const sizes = "(min-width: 768px) 560px, min(78vw, 420px)";
  return (
    <>
      <source type="image/avif" media={media} sizes={sizes} srcSet={`${b}-640.avif 640w, ${b}-1200.avif 1200w`} />
      <source type="image/webp" media={media} sizes={sizes} srcSet={`${b}-640.webp 640w, ${b}-1200.webp 1200w`} />
    </>
  );
}

export default function Portrait() {
  const [forced, setForced] = useState<Theme | null>(null);

  useEffect(() => {
    const read = () => setForced(forcedTheme());
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  const src = `/media/portrait-${forced ?? "day"}-1200.webp`;
  return (
    <div className="fm-portrait">
      <picture>
        {forced ? (
          <Sources theme={forced} />
        ) : (
          <>
            <Sources theme="night" media="(prefers-color-scheme: dark)" />
            <Sources theme="day" />
          </>
        )}
        <img src={src} alt="Vikas Jaiswal" width={1752} height={2150} loading="eager" decoding="async" />
      </picture>
    </div>
  );
}
