import { Reveal } from '@/components/ui/Reveal';
import { WHY_CHOOSE_US } from '@/lib/constants';

export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-heading"
      className="section bg-ink-soft border-y border-ink/5"
    >
      <div className="container-prose">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="eyebrow">Why homeowners pick us</span>
            <h2 id="why-heading" className="heading-h2 mt-3">
              Family-owned. Master-electrician-led. Built on word of mouth.
            </h2>
            <p className="lead mt-5">
              Most of our work comes from referrals — neighbors telling neighbors. That happens
              when you do the work right, communicate clearly, and charge what you said you would.
            </p>
          </div>

          <ul className="lg:col-span-7 grid gap-6 sm:grid-cols-2">
            {WHY_CHOOSE_US.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal as="li" key={item.title} delay={i * 0.05}>
                  <div className="h-full rounded-xl border border-ink/10 bg-white p-6 shadow-card hover:shadow-lift hover:border-brand/30 transition-all">
                    <div
                      aria-hidden="true"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand text-white"
                    >
                      <Icon className="h-5 w-5" strokeWidth={2.2} />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-ink-body leading-relaxed">{item.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
