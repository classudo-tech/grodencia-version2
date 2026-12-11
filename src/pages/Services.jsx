import Header from "../components/Header";
import Footer from "../components/Footer";

const services = [
  {
    img: "./services/architecture-design.png",
    title: "Architectural Designing",
    sub: "Architecture · Interior · Structural · Horticultural",
  },
  {
    img: "./services/soil-testing.png",
    title: "Soil Testing & Borewell",
    sub: "Soil Testing · Water Borewell · Basement Pit Digging · Piling & Earthing",
  },
  {
    img: "./services/interior-design.png",
    title: "Interior Designing",
    sub: "With Warranty · Waterproofing · Epoxy Services",
  },
  {
    img: "./services/structure-design.png",
    title: "Structure Designing",
    sub: "Structural Analysis · BIM Modeling · Load Calculations",
  },
  {
    img: "./services/horticulture-design.png",
    title: "Landscaping & Horticulture",
    sub: "Garden Design · Horticulture · Outdoor Spaces",
  },
  {
    img: "./services/construction-design.png",
    title: "Construction Services",
    sub: "With Warranty · House & Commercial · Renovation · Plumbing · Electrical · Painting",
  },
  {
    img: "./services/water-proofing.png",
    title: "Waterproofing & Epoxy",
    sub: "Waterproofing · Epoxy Flooring · Terrace Treatment",
  },
  {
    img: "./services/fabrication-works.png",
    title: "Fabrication Services",
    sub: "Iron & Steel · Pre-Fabricated · PUF Panels · Temporary Structures",
  },
  {
    img: "https://i.pinimg.com/1200x/e7/57/91/e75791641da1a2b052471970c7e15dfe.jpg",
    title: "Security & Safety",
    sub: "Camera Installation · Security Alarms · Fire Safety · Smart Locks",
  },
  {
    img: "https://i.pinimg.com/1200x/c8/a8/c0/c8a8c03a010d086093db9410ccb89ae0.jpg",
    title: "Swimming Pool & Jacuzzi",
    sub: "Swimming Pool · Jacuzzi · Pool Fittings · Maintenance",
  },
  {
    img: "https://i.pinimg.com/736x/19/7f/7c/197f7c2b85031cce049c6dce8e454407.jpg",
    title: "Carpenter Works",
    sub: "Custom Carpentry · Doors & Windows · Wooden Fixtures · Repairs",
  },
  {
    img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800",
    title: "All Type of Interior Products",
    sub: "Wallpapers · WPC Panels · False Ceiling · Flooring · Decorative Items",
  },
  {
    img: "https://i.pinimg.com/1200x/df/e4/55/dfe4558fc7987b8e3290e26cc1dacf5a.jpg",
    title: "Kitchen",
    sub: "Modular Kitchen · Classical Kitchen · Chimney · Sinks · Water Purifier",
  },
  {
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800",
    title: "Designing Works",
    sub: "Architectural · Interior · Structural · Horticultural Designing",
  },
  {
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800",
    title: "Classical House & Furniture",
    sub: "Classical Architecture · Classical Interiors · Bespoke Furniture",
  },
  {
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=800",
    title: "Modern House & Furniture",
    sub: "Modern Architecture · Contemporary Interiors · Modern Furniture",
  },
  {
    img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=800",
    title: "Bathroom — Modern & Classical",
    sub: "Modern Bathroom · Classical Bathroom · Bath Fittings · Jacuzzi",
  },
  {
    img: "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?auto=format&fit=crop&q=80&w=800",
    title: "Loans & Insurance",
    sub: "Home Loan · Renovation Loan · Home Insurance · Solar Subsidy",
  },
  {
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800",
    title: "Real Estate — Buy & Sell",
    sub: "Residential · Commercial · Property Consultation · Buy & Sell",
  },
];

export default function Services() {
  return (
    <div className="bg-background text-on-surface font-body selection:bg-secondary-container selection:text-on-secondary-container">
      <Header />
      <main className="pt-32 pb-24">
        {/* Hero Header */}
        <header className="px-8 max-w-[1920px] mx-auto mb-20 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <span className="font-label uppercase tracking-[0.3em] text-secondary text-xs mb-4 block">
                Sovereign Construction
              </span>
              <h1 className="text-5xl md:text-7xl font-headline font-bold text-primary tracking-tighter leading-tight mb-6">
                The Foundation <br /> of{" "}
                <span className="italic font-normal text-primary-container">
                  Legacy
                </span>
              </h1>
            </div>
            <div className="md:text-right">
              <p className="text-xl text-on-surface-variant font-body leading-relaxed max-w-md ml-auto">
                At Grodencia, we don't just build structures; we architect
                monuments to success. Every pillar is a promise of permanence.
              </p>
              <div className="flex items-center gap-4 mt-6 justify-center md:justify-end">
                <div className="h-px w-12 bg-secondary/50"></div>
                <span className="text-secondary font-label text-[10px] tracking-widest uppercase">
                  Est. 1984 Excellence
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Section 1: Philosophy */}
        <section className="py-32 px-8 bg-surface">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-primary-container font-headline text-4xl md:text-5xl leading-tight">
                Beyond Engineering, <br /> Architectural Poetry.
              </h2>
              <p className="text-on-surface-variant text-lg leading-relaxed font-light">
                Our philosophy centers on the convergence of industrial strength
                and aesthetic grace. We believe a home should withstand
                centuries while evoking the same emotion as a masterpiece in a
                gallery.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <span className="block text-3xl font-headline text-secondary mb-2">
                    0.01mm
                  </span>
                  <span className="text-xs font-label uppercase tracking-widest text-on-surface opacity-60">
                    Precision Tolerance
                  </span>
                </div>
                <div>
                  <span className="block text-3xl font-headline text-secondary mb-2">
                    500 Year
                  </span>
                  <span className="text-xs font-label uppercase tracking-widest text-on-surface opacity-60">
                    Structure Integrity
                  </span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-lg shadow-2xl">
                <img
                  className="w-full h-full object-cover"
                  src="./modern-interior.png"
                  alt="Detail"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 hidden md:block w-64 p-8 bg-surface-container shadow-xl">
                <span className="material-symbols-outlined text-secondary text-4xl mb-4">
                  architecture
                </span>
                <p className="text-xs font-label uppercase tracking-widest leading-loose">
                  Curated craftsmanship for the modern elite.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Services We Offer */}
        <section className="py-32 bg-surface">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-xl">
                <h2 className="text-primary-container font-headline text-4xl md:text-5xl mb-6">
                  Services We Offer
                </h2>
                <p className="text-on-surface-variant font-light">
                  From ground-breaking to final handover, our multidisciplinary
                  teams deliver every vertical of premium construction and
                  design.
                </p>
              </div>
              <a
                className="text-secondary font-label tracking-widest uppercase text-sm border-b border-secondary/30 pb-2 hover:border-secondary transition-all"
                href="#"
              >
                Book Consultation
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((s, i) => (
                <div
                  key={i}
                  className="relative group overflow-hidden rounded-lg"
                >
                  <div className="aspect-square bg-surface-container-high overflow-hidden">
                    <img
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      src={s.img}
                      alt={s.title}
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="glass-nav p-6 shadow-xl w-full">
                      <h4 className="font-headline text-xl text-primary-container mb-2">
                        {s.title}
                      </h4>
                      <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant">
                        {s.sub}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: The Sovereign Process */}
        <section className="py-32 bg-surface-container-low overflow-hidden">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-24">
              <h2 className="text-primary-container font-headline text-4xl md:text-5xl mb-6">
                The Sovereign Process
              </h2>
              <div className="w-24 h-1 bg-secondary mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                {
                  n: "01",
                  icon: "lightbulb",
                  title: "Vision",
                  desc: "Defining the soul of the project through bespoke consultations and conceptual alchemy.",
                  bg: "bg-surface",
                },
                {
                  n: "02",
                  icon: "architecture",
                  title: "Blueprint",
                  desc: "Precise technical mapping utilizing advanced BIM modeling and structural simulation.",
                  bg: "bg-surface-container",
                },
                {
                  n: "03",
                  icon: "construction",
                  title: "Mastercraft",
                  desc: "Execution by elite artisans and site engineers under rigorous quality protocols.",
                  bg: "bg-surface",
                },
                {
                  n: "04",
                  icon: "key",
                  title: "Handover",
                  desc: "The final reveal of your legacy property, polished and prepared for immediate living.",
                  bg: "bg-surface-container",
                },
              ].map((s, i) => (
                <div
                  key={i}
                  className={`group relative p-10 ${s.bg} transition-all duration-500 hover:bg-primary-container`}
                >
                  <span className="text-6xl font-headline text-secondary/20 absolute top-4 right-8 group-hover:text-secondary/10">
                    {s.n}
                  </span>
                  <div className="relative z-10">
                    <span className="material-symbols-outlined text-secondary text-3xl mb-12">
                      {s.icon}
                    </span>
                    <h3 className="text-2xl font-headline text-primary-container mb-4 group-hover:text-white">
                      {s.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed font-light group-hover:text-surface-variant/80">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-8">
          <div className="max-w-7xl mx-auto royal-gradient rounded-xl p-16 md:p-32 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] -mr-48 -mt-48"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-[80px] -ml-32 -mb-32"></div>
            <div className="relative z-10">
              <h2 className="text-white font-headline text-4xl md:text-6xl mb-10">
                Begin Your Legacy
              </h2>
              <p className="text-surface-variant/70 text-lg max-w-xl mx-auto font-light leading-relaxed mb-12">
                A property is a statement of intent. Let us help you craft
                yours. Private consultations available globally.
              </p>
              <button className="bg-secondary text-white px-12 py-5 rounded-md font-label tracking-widest uppercase text-sm hover:bg-on-secondary-container transition-colors shadow-2xl">
                Book a Private Consultation
              </button>
              <div className="mt-12 flex justify-center gap-8 text-secondary/50 text-xs font-label uppercase tracking-widest">
                <span>Lucknow</span>
                <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                <span>Delhi</span>
                <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                <span>Mumbai</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
