import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Emagrecimento sem viver de dieta", detail: "Acompanhamento para emagrecer sem lista de proibidos: o que conta é a frequência e um caminho possível dentro da sua rotina real.", Icon: LeafIcon },
  { title: "Bariátrica e saúde metabólica", detail: "Cuidado nutricional voltado a quem passou — ou vai passar — pela cirurgia bariátrica e à saúde metabólica, com atenção ao seu momento.", Icon: MotionIcon },
  { title: "Saúde da mulher", detail: "Nutrição funcional pensada para as fases da vida da mulher, com escuta e sem terrorismo alimentar.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Sem viver<br /><em>de dieta.</em></h2>
          <p className={styles.note} data-reveal>Cuidar da alimentação não precisa ser viver de dieta. É construir, com constância, um caminho leve e possível — do seu jeito, na sua rotina real.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como agendar <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
