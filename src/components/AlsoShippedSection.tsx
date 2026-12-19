import { alsoShipped } from "../content/alsoShipped";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";

export function AlsoShippedSection() {
  return (
    <section id="also-shipped" className="section also-shipped" aria-labelledby="also-shipped-title">
      <div className="container">
        <SectionHeader
          id="also-shipped-title"
          eyebrow="07 — Also shipped"
          title="Other production work worth naming"
          lede="Smaller deliveries that shipped alongside the three case studies — each one a real integration, migration, or hardening task."
        />

        <ul className="shipped-grid">
          {alsoShipped.map((item) => (
            <li className="shipped-card" key={item.title}>
              <span className="shipped-icon" aria-hidden="true">
                <Icon name={item.icon} size={18} />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
