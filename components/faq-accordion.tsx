"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import styles from "./faq-section.module.css";

const questions = [
  {
    question: "Como faço para agendar?",
    answer:
      "Chame a Nádia pelo WhatsApp no botão desta página, conte seu objetivo e combine o horário. Horários e formato do atendimento são confirmados no retorno.",
  },
  {
    question: "Quais são os focos da Nádia?",
    answer:
      "Nutrição funcional com foco em emagrecimento, bariátrica, saúde metabólica e saúde da mulher — com a proposta de emagrecer sem viver de dieta.",
  },
  {
    question: "Onde consulto valores e formatos de atendimento?",
    answer:
      "Os valores, horários e formatos de atendimento são informados pela Nádia no retorno pelo WhatsApp ou pelo Instagram.",
  },
  {
    question: "Onde encontro a Nádia no Instagram?",
    answer:
      <>O perfil é <a href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}</a>.</>,
  },
];

export function FAQAccordion() {
  const [active, setActive] = useState<number | null>(1);

  return (
    <div className={styles.list} data-reveal>
      {questions.map((item, index) => {
        const expanded = active === index;

        return (
          <div className={styles.item} key={item.question}>
            <h3>
              <button
                className={styles.question}
                type="button"
                id={`faq-button-${index}`}
                aria-expanded={expanded}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setActive(current => current === index ? null : index)}
              >
                <span>{item.question}</span>
                <span className={styles.plus} aria-hidden="true" />
              </button>
            </h3>
            <div
              className={styles.answer}
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-button-${index}`}
              aria-hidden={!expanded}
              inert={!expanded}
              data-open={expanded}
            >
              <div className={styles.answerClip}>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
