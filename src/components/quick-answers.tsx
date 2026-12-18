import { quickAnswers } from "@/lib/quick-answers";

export function QuickAnswers() {
  return (
    <section className="quick-answers" id="questions" aria-labelledby="questions-title">
      <p className="eyebrow">A FEW USEFUL ANSWERS</p>
      <h2 id="questions-title">What would you like to know?</h2>
      <div className="answers-grid">
        {quickAnswers.map(({ id, question, answer }) => (
          <article className="answer-item" id={id} key={id}>
            <h3><a className="service-anchor" href={`#${id}`}>{question}</a></h3>
            <p>{answer}</p>
          </article>
        ))}
      </div>
      <p className="answers-next">Have something more specific in mind? <a href="#contact">Tell us what you want to change.</a></p>
    </section>
  );
}
