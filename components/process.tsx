import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import { bookingLink } from "@/lib/site";
import styles from "./process.module.css";

const steps = [
  { number: "01", title: "Chame no WhatsApp", description: "Toque no botão desta página e fale direto com a Nádia pelo WhatsApp." },
  { number: "02", title: "Conte seu objetivo", description: "Diga o que você procura — emagrecimento, bariátrica, saúde metabólica ou saúde da mulher." },
  { number: "03", title: "Combine o horário", description: "Horários, valores e o formato do atendimento são confirmados no retorno da conversa." },
];

export function Process() {
  return (
    <section className={styles.section} id="como-funciona" tabIndex={-1} aria-labelledby="process-heading">
      <div className="section-kicker" data-reveal><span>02 / COMO FUNCIONA</span></div>
      <div className={styles.introduction}>
        <h2 id="process-heading" data-reveal>Como agendar<br /><em>sua consulta</em></h2>
        <p data-reveal>O primeiro passo é uma conversa pelo WhatsApp.</p>
      </div>
      <ol className={styles.steps} aria-label="Primeiros passos para agendar sua consulta">
        {steps.map((step,index)=>(
          <li key={step.number} className={styles.step} data-reveal="up" data-delay={index*120}>
            <div className={styles.stepTop}><span className={styles.number}>{step.number}</span><span className={styles.line} /><span className={styles.point} /></div>
            <h3>{step.title}</h3><p>{step.description}</p>
            <span className={styles.icon} aria-hidden="true">{index===1?<MotionIcon />:<LeafIcon />}</span>
          </li>
        ))}
      </ol>
      <a className="text-link" href={bookingLink()} target="_blank" rel="noopener noreferrer" data-reveal>Solicitar agendamento <ArrowUpRight /></a>
    </section>
  );
}
