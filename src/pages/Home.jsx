import Header from "../components/Header";
import Footer from "../components/Footer";
import FAQ from "../components/FAQ";
import HeroSlider from "../components/HeroSlider";
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";

export default function Home() {
  return (
    <div className="bg-surface font-body text-on-surface selection:bg-secondary-container selection:text-on-secondary-container">
      <Header />
      <HeroSlider />

      {/* Services Grid */}
      <section className="py-32 px-8 max-w-screen-2xl mx-auto">
        <div className="mb-20">
          <h2 className="text-5xl font-headline text-primary mb-4">
            World-Class Solutions
          </h2>
          <div className="w-24 h-1 bg-secondary mb-8"></div>
          <p className="text-on-surface-variant max-w-2xl font-light text-lg">
            From architectural blueprints to the final touch of a bespoke
            modular kitchen, we redefine the standard of modern living.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="glass-card p-10 rounded-xl border border-secondary/10 gold-glow transition-all duration-500 group">
            <span className="material-symbols-outlined text-4xl text-secondary mb-6 block group-hover:scale-110 transition-transform">
              architecture
            </span>
            <h3 className="text-xl font-headline font-bold mb-4 text-primary">
              Luxury Construction
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              End-to-end premium residential and commercial construction with
              structural integrity.
            </p>
          </div>
          <div className="glass-card p-10 rounded-xl border border-secondary/10 gold-glow transition-all duration-500 group">
            <span className="material-symbols-outlined text-4xl text-secondary mb-6 block group-hover:scale-110 transition-transform">
              chair
            </span>
            <h3 className="text-xl font-headline font-bold mb-4 text-primary">
              Interior Design
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Curating spaces that reflect your soul through bespoke textures,
              colors, and layouts.
            </p>
          </div>
          <div className="glass-card p-10 rounded-xl border border-secondary/10 gold-glow transition-all duration-500 group">
            <span className="material-symbols-outlined text-4xl text-secondary mb-6 block group-hover:scale-110 transition-transform">
              countertops
            </span>
            <h3 className="text-xl font-headline font-bold mb-4 text-primary">
              Modular Kitchen
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              German-engineered precision and Italian aesthetics for the heart
              of your home.
            </p>
          </div>
          <div className="glass-card p-10 rounded-xl border border-secondary/10 gold-glow transition-all duration-500 group">
            <span className="material-symbols-outlined text-4xl text-secondary mb-6 block group-hover:scale-110 transition-transform">
              floor_lamp
            </span>
            <h3 className="text-xl font-headline font-bold mb-4 text-primary">
              Lighting Design
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Atmospheric lighting solutions that enhance architectural beauty
              and mood.
            </p>
          </div>
          <div className="glass-card p-10 rounded-xl border border-secondary/10 gold-glow transition-all duration-500 group">
            <span className="material-symbols-outlined text-4xl text-secondary mb-6 block group-hover:scale-110 transition-transform">
              landscape
            </span>
            <h3 className="text-xl font-headline font-bold mb-4 text-primary">
              Landscape Architecture
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Harmonizing nature with structure through elite horticultural
              design.
            </p>
          </div>
          <div className="glass-card p-10 rounded-xl border border-secondary/10 gold-glow transition-all duration-500 group">
            <span className="material-symbols-outlined text-4xl text-secondary mb-6 block group-hover:scale-110 transition-transform">
              security
            </span>
            <h3 className="text-xl font-headline font-bold mb-4 text-primary">
              Smart Home Security
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Integrated invisible security systems for peace of mind and
              protection.
            </p>
          </div>
          <div className="glass-card p-10 rounded-xl border border-secondary/10 gold-glow transition-all duration-500 group">
            <span className="material-symbols-outlined text-4xl text-secondary mb-6 block group-hover:scale-110 transition-transform">
              foundation
            </span>
            <h3 className="text-xl font-headline font-bold mb-4 text-primary">
              Renovation
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Giving historical or dated structures a modern sovereign upgrade.
            </p>
          </div>
          <div className="glass-card p-10 rounded-xl border border-secondary/10 gold-glow transition-all duration-500 group">
            <span className="material-symbols-outlined text-4xl text-secondary mb-6 block group-hover:scale-110 transition-transform">
              home_storage
            </span>
            <h3 className="text-xl font-headline font-bold mb-4 text-primary">
              Bespoke Furniture
            </h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Custom hand-crafted pieces that serve as the focal points of your
              rooms.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Gallery */}
      <section className="bg-surface-container py-32 overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <span className="text-secondary font-bold tracking-widest text-xs uppercase mb-2 block">
                Portfolio
              </span>
              <h2 className="text-5xl font-headline text-primary">
                Iconic Landmarks
              </h2>
            </div>
            <button className="font-label text-secondary font-bold flex items-center gap-2 group">
              VIEW ALL PROJECTS{" "}
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
                arrow_forward
              </span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto">
            <div className="md:col-span-8 group relative overflow-hidden rounded-xl aspect-video">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src="https://i.pinimg.com/1200x/f2/99/6a/f2996a5b443d012d200e3adb69a663ea.jpg"
                alt="Project 1"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                <p className="text-secondary font-bold text-sm tracking-widest uppercase mb-2">
                  Modern Villa
                </p>
                <h4 className="text-3xl font-headline text-surface">
                  The Glass House Residency
                </h4>
              </div>
            </div>
            <div className="md:col-span-4 group relative overflow-hidden rounded-xl aspect-square md:aspect-auto">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZG9-0LVvM7v37ef2ghkZEtAjOugllqrRmPlhupjmX9Qugh78gC-DAtBPCpH9O6FH5QhNsL8k7pnaGyPrPlzDf-y32LJe1_4jmnfcRjdJvYQmIL_yMxqmjCGlXqwcfD8RX9osSOvRuP2izIQAIe56YAtcu8JxxoN0CvW4FBDM_z0YJfhjbVYnIypAoQGaJuEySedU3FykcotmC0kp4v8DzP2TdEgNjqR22Szqw6EpJ7Dwj8lwdEl87l-XFteNWryh7H8Hx_0ldsVEN"
                alt="Project 2"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <p className="text-secondary font-bold text-sm tracking-widest uppercase mb-1">
                  Sanitary
                </p>
                <h4 className="text-2xl font-headline text-surface">
                  Royal Spa Suite
                </h4>
              </div>
            </div>
            <div className="md:col-span-4 group relative overflow-hidden rounded-xl aspect-square md:aspect-auto">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmghbylxE1awUod-B9ynqc-2nx7OatWKa0JJcuXTHyleKjynrRuIe3K_wkmHPP0bMxqswWqBYCEHcP_LQfGxix1FJJAbz3Kgxzy4IGg__jEcH5bPiGiU1JwajL_qWsQTAa0IC7T3iOsHS0J8q71nfA1e6iqXdjyD35hTiEOOtFzG0zTBw4UMijiFYb58qYuJHeODEaOsPenkY7P3HSE_sZGTYehzCkmuLMbnYqibbz_ncfLfs9R5VuhyMuHIkgOb91xwxfBnnSpIek"
                alt="Project 3"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <p className="text-secondary font-bold text-sm tracking-widest uppercase mb-1">
                  Interiors
                </p>
                <h4 className="text-2xl font-headline text-surface">
                  The Culinary Hub
                </h4>
              </div>
            </div>
            <div className="md:col-span-8 group relative overflow-hidden rounded-xl aspect-video">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src="https://i.pinimg.com/736x/62/32/1d/62321dabe2ce1a85e9dd944339c15d1f.jpg"
                alt="Project 4"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                <p className="text-secondary font-bold text-sm tracking-widest uppercase mb-2">
                  Construction
                </p>
                <h4 className="text-3xl font-headline text-surface">
                  Zenith Estate Plaza
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Transformation (Before & After) */}
      <section className="py-32 bg-surface text-center overflow-hidden">
        <div className="max-w-[1920px] mx-auto px-8 relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] -mr-48 -mt-48 pointer-events-none"></div>
          <span className="font-label uppercase tracking-[0.3em] text-secondary text-xs mb-4 block relative z-10">
            The Metamorphosis
          </span>
          <h2 className="text-5xl font-headline text-primary mb-6 relative z-10">
            Vision to Reality
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto font-light text-lg mb-16 relative z-10">
            Slide to see how our master architects orchestrate the
            transformation of raw structure into breathtaking, sovereign spaces.
          </p>
          <div className="max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-secondary/20 relative z-10">
            <ReactCompareSlider
              style={{ height: "600px", width: "100%" }}
              itemOne={
                <ReactCompareSliderImage
                  src="./before.png"
                  alt="Before Grodencia"
                />
              }
              itemTwo={
                <ReactCompareSliderImage
                  src="./after.png"
                  alt="After Grodencia"
                />
              }
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 bg-surface">
        <div className="max-w-screen-2xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="w-full aspect-[4/5] rounded-xl overflow-hidden shadow-2xl relative z-10">
              <img
                className="w-full h-full object-cover"
                src="./grodencia-standard.png"
                alt="Architect"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-secondary-container rounded-xl -z-0 hidden lg:block"></div>
            <div className="absolute top-10 -left-10 w-48 h-48 border-2 border-secondary rounded-xl -z-0 hidden lg:block"></div>
          </div>
          <div>
            <h2 className="text-5xl font-headline text-primary mb-12">
              The Grodencia Standard
            </h2>
            <div className="space-y-12">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary">
                    verified_user
                  </span>
                </div>
                <div>
                  <h4 className="text-xl font-headline font-bold mb-2">
                    Uncompromising Quality
                  </h4>
                  <p className="text-on-surface-variant leading-relaxed">
                    We use grade-A materials sourced globally to ensure your
                    sanctuary lasts generations.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary">
                    handyman
                  </span>
                </div>
                <div>
                  <h4 className="text-xl font-headline font-bold mb-2">
                    Artisan Craftsmanship
                  </h4>
                  <p className="text-on-surface-variant leading-relaxed">
                    Our builders and designers are masters of their craft,
                    obsessive over every millimeter.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary">
                    schedule
                  </span>
                </div>
                <div>
                  <h4 className="text-xl font-headline font-bold mb-2">
                    On-Time Delivery
                  </h4>
                  <p className="text-on-surface-variant leading-relaxed">
                    Punctuality is the courtesy of kings. We respect your
                    timeline with absolute precision.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Finance & Support */}
      <section className="py-32 bg-primary-container text-surface">
        <div className="max-w-screen-2xl mx-auto px-8 text-center mb-20">
          <h2 className="text-5xl font-headline mb-6">Financial Empowerment</h2>
          <p className="text-on-primary-container max-w-2xl mx-auto text-lg font-light">
            Seamless financing solutions to bring your dream estate to life
            without the weight of bureaucracy.
          </p>
        </div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="royal-gradient p-12 rounded-2xl border border-on-primary-container/20 group hover:border-secondary transition-all duration-500">
            <span className="material-symbols-outlined text-5xl text-secondary mb-8 block">
              account_balance
            </span>
            <h3 className="text-2xl font-headline font-bold mb-4">
              Elite Home Loans
            </h3>
            <p className="text-on-primary-container mb-8 leading-relaxed">
              Preferential interest rates and fast-track processing through our
              private banking partners.
            </p>
            <button className="text-secondary font-bold tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
              LEARN MORE{" "}
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
          <div className="royal-gradient p-12 rounded-2xl border border-on-primary-container/20 group hover:border-secondary transition-all duration-500">
            <span className="material-symbols-outlined text-5xl text-secondary mb-8 block">
              real_estate_agent
            </span>
            <h3 className="text-2xl font-headline font-bold mb-4">
              Renovation Finance
            </h3>
            <p className="text-on-primary-container mb-8 leading-relaxed">
              Flexible credit lines specifically tailored for luxury property
              upgrades and modernizations.
            </p>
            <button className="text-secondary font-bold tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
              LEARN MORE{" "}
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 bg-surface overflow-hidden relative">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-5xl font-headline text-primary mb-8">
                Begin Your Journey
              </h2>
              <p className="text-on-surface-variant text-lg mb-12 leading-relaxed">
                Whether you are building from scratch or redesigning a legacy
                home, our consultants are ready to discuss your vision.
              </p>
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-secondary-container">
                      location_on
                    </span>
                  </div>
                  <span className="text-lg font-headline text-primary font-bold leading-snug">
                    B4 Vardan Khand, Gomtinagar Extension,
                    <br />
                    Sector-1, Lucknow, UP - 226010
                  </span>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-secondary-container">
                      call
                    </span>
                  </div>
                  <a
                    href="tel:+919120204999"
                    className="text-xl font-headline text-primary font-bold hover:text-secondary transition-colors"
                  >
                    +91 91202 04999
                  </a>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-secondary-container">
                      mail
                    </span>
                  </div>
                  <a
                    href="mailto:grodencia@gmail.com"
                    className="text-xl font-headline text-primary font-bold hover:text-secondary transition-colors"
                  >
                    grodencia@gmail.com
                  </a>
                </div>
              </div>
            </div>
            <div className="glass-card p-12 rounded-2xl border border-secondary/10 shadow-xl">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                      Name
                    </label>
                    <input
                      className="w-full bg-surface-container-high border-none rounded-md px-6 py-4 focus:ring-2 focus:ring-secondary/20 transition-all"
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                      Email
                    </label>
                    <input
                      className="w-full bg-surface-container-high border-none rounded-md px-6 py-4 focus:ring-2 focus:ring-secondary/20 transition-all"
                      type="email"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                    Service Interest
                  </label>
                  <select className="w-full bg-surface-container-high border-none rounded-md px-6 py-4 focus:ring-2 focus:ring-secondary/20 transition-all">
                    <option>Construction</option>
                    <option>Interior Design</option>
                    <option>Product Inquiry</option>
                    <option>Financing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">
                    Message
                  </label>
                  <textarea
                    className="w-full bg-surface-container-high border-none rounded-md px-6 py-4 focus:ring-2 focus:ring-secondary/20 transition-all"
                    rows="4"
                  ></textarea>
                </div>
                <button
                  className="w-full bg-primary-container text-on-primary py-5 rounded-md font-bold tracking-widest hover:bg-secondary transition-all"
                  type="button"
                >
                  SEND INQUIRY
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ />

      <Footer />
    </div>
  );
}
