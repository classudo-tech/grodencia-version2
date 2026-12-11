import { useState } from 'react';

const faqs = [
  {
    q: "What types of projects does Grodencia undertake?",
    a: "Grodencia handles the full spectrum — from ground-up luxury residential villas and commercial towers to bespoke interior fit-outs, modular kitchens, landscape architecture, and complete renovation of heritage properties. No project is too complex or too refined."
  },
  {
    q: "How long does a typical luxury construction project take?",
    a: "Timelines vary by scope. A bespoke villa typically spans 18–36 months from blueprinting to handover. Interior-only projects range from 3–9 months. We provide a detailed phase-by-phase schedule during the initial consultation, and we hold ourselves to it."
  },
  {
    q: "Do you source materials internationally?",
    a: "Yes. Our procurement network spans Carrara marble quarries in Italy, precision metallurgical foundries in Germany, artisan tile workshops in Spain, and heritage timber mills in Scandinavia. Every material is Grade-A certified and ethically sourced."
  },
  {
    q: "Can I customize every aspect of my space?",
    a: "Absolutely. Customization is not an add-on at Grodencia — it is the default. From structural layouts and ceiling heights to bespoke hardware finishes and custom furniture commissions, every element is tailored to your vision and lifestyle."
  },
  {
    q: "What is included in the post-handover support?",
    a: "We provide a 12-month comprehensive defect liability period, a dedicated concierge line for maintenance coordination, and optional annual estate inspection packages. Our relationship with clients does not end at handover — it begins there."
  },
  {
    q: "Do you offer financing or payment plan options?",
    a: "Yes. Through our private banking partners, we offer preferential home loan rates, milestone-based payment structures, and flexible renovation credit lines. Our financial advisors will tailor a plan that aligns with your investment strategy."
  },
  {
    q: "How do I begin a project with Grodencia?",
    a: "Start with a private consultation — either in-person at our studio or via a secure video call. Our design and planning team will assess your brief, site, and budget, then present a feasibility outline within 7 working days."
  },
  {
    q: "Does Grodencia handle permits and regulatory approvals?",
    a: "Yes. Our in-house legal and compliance team manages all municipal permits, environmental clearances, structural approvals, and NOCs. We navigate the regulatory landscape so you can focus entirely on the vision."
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-32 bg-background border-t border-outline-variant/10">
      <div className="max-w-4xl mx-auto px-8">
        <div className="text-center mb-16">
          <span className="font-label uppercase tracking-[0.3em] text-secondary text-xs mb-4 block">Knowledge Base</span>
          <h2 className="text-5xl font-headline font-bold text-primary tracking-tighter mb-4">Frequently Asked Questions</h2>
          <p className="text-on-surface-variant text-lg font-light max-w-xl mx-auto">Everything you need to know before commissioning your sovereign space.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-outline-variant/20 rounded-xl overflow-hidden transition-colors duration-300 hover:border-secondary/30"
            >
              <button
                className="w-full flex justify-between items-center p-6 text-left group"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className={`font-headline text-lg font-semibold transition-colors duration-300 ${open === i ? 'text-secondary' : 'text-primary group-hover:text-secondary'}`}>
                  {faq.q}
                </span>
                <span className={`material-symbols-outlined text-secondary shrink-0 ml-4 transition-transform duration-300 ${open === i ? 'rotate-45' : ''}`}>
                  add
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-500 ease-in-out ${open === i ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="px-6 pb-6 text-on-surface-variant leading-relaxed text-sm border-t border-outline-variant/10 pt-4">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
