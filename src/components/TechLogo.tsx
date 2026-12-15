import { siAngular, siHibernate, siJsonwebtokens, siMysql, siOpenjdk, siPython, siReact, siSpringboot, siTypescript } from "simple-icons";

const ICONS = {
  Java: siOpenjdk,
  "Spring Boot": siSpringboot,
  Hibernate: siHibernate,
  MySQL: siMysql,
  JWT: siJsonwebtokens,
  Python: siPython,
  Angular: siAngular,
  React: siReact,
  TypeScript: siTypescript,
} as const;

// Official brand glyph, one colour, always with a visible name.
export default function TechLogo({ name }: { name: keyof typeof ICONS }) {
  return (
    <li className="fm-logo">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d={ICONS[name].path} />
      </svg>
      {name}
    </li>
  );
}
