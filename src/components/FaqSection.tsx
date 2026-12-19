import { faqs } from "../content/faq";
import { Icon } from "./Icon";
import { SectionHeader } from "./SectionHeader";

export function FaqSection() {
  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-intro">
          <SectionHeader
            id="faq-title"
            eyebrow="09 — Straight answers"
            title="FAQ"
            lede="The questions recruiters and hiring managers ask most, answered without marketing padding."
          />
          <div className="faq-intro-card">
            <p className="faq-intro-title">Still have a question?</p>
            <p className="faq-intro-text">
              Email me directly and I will reply. I answer every message.
            </p>
            <a className="text-link" href="#contact">
              Jump to contact details
              <Icon name="arrowDown" size={16} />
            </a>
          </div>
        </div>

        <div className="faq-list">
          {faqs.map((item, index) => (
            <details className="faq-item" key={item.question} open={index === 0}>
              <summary className="faq-summary">
                <span className="faq-question">{item.question}</span>
                <Icon name="chevronDown" size={18} />
              </summary>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
