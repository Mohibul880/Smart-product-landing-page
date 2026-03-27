const faqs = [
  ['কত দিনে ডেলিভারি হবে?', 'ঢাকায় ১-২ দিন, বাইরে ২-৪ দিন।'],
  ['COD আছে?', 'জি, cash on delivery available।'],
  ['একবার চার্জে কতবার use করা যায়?', 'সাধারণ ব্যবহারে কয়েকবার blend করা যায়।'],
];

export default function FAQ() {
  return (
    <section className="section-block">
      <div className="container narrow">
        <div className="section-title">
          <h2>Common Questions</h2>
        </div>
        <div className="faq-wrap">
          {faqs.map(([q, a]) => (
            <details key={q} className="faq-item">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
