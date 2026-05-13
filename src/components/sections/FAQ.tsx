import { Accordion } from '@/components/ui/Accordion';
import { FAQS } from '@/lib/constants';

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section bg-white"
    >
      <div className="container-prose">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <span className="eyebrow">FAQs</span>
            <h2 id="faq-heading" className="heading-h2 mt-3">
              Common questions, straight answers
            </h2>
            <p className="lead mt-5">
              Still have a question? Give us a call — we&apos;d rather talk through your specific
              situation than have you guess.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
}
