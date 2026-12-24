import { alsoShipped } from "../content/alsoShipped";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";

export function AlsoShippedSection() {
  return (
    <section id="also-shipped" className="section also-shipped" aria-labelledby="also-shipped-title">
      <div className="container">
        <SectionHeader
          id="also-shipped-title"
          title="Other production work worth naming"
        />

        <ul className="shipped-grid">
          {alsoShipped.map((item) => (
            <li className="shipped-card" key={item.title}>
              <span className="shipped-icon" aria-hidden="true">
                <Icon name={item.icon} size={18} />
              </span>
              <div>
                <h3>{item.title}</h3>
                <details className="more">
                  <summary>Details</summary>
                  <p>{item.description}</p>
                </details>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
