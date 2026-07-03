import { useState } from "react";
import { siteConfig } from "../data/siteConfig";

export function FAQAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {siteConfig.faqs.map((item, index) => (
        <div key={item.question} className="faq-item">
          <button type="button" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}>
            <span>{item.question}</span>
            <b>{open === index ? "−" : "+"}</b>
          </button>
          <div className="faq-answer" hidden={open !== index}>
            <p>{item.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
