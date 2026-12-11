import Header from "../components/Header";
import Footer from "../components/Footer";

export default function About() {
  return (
    <div className="bg-surface font-body text-on-surface selection:bg-secondary-container selection:text-on-secondary-container">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[80vh] w-full flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMs7rSowZDEe5L3ZzH3QhG6L3pAte_xQkFmHhYp_oONLnjw9tPZ_MhhH2d6DngZJ2nB71QkQ0sYhFmJ0j9Fh71wnt35t1G2o_i5f8u-8rAolv5OIfWlFEx815-5z_pB4OQhlsN_mrdQfPZ7L1w2XgR11XEQE-f9d-oHn0uP0qINeM9aBqI1uX7zQY4PmdS6u_TzC_UqXn4L_H-oQk0O97T3RkH46zW-b2H5GgM_iONhWd-QeUhmM2i8Y00PjJvH2iSgX0B"
              alt=""
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-primary/40"></div>
          </div>
          <div className="relative z-10 max-w-screen-2xl mx-auto px-8 w-full pt-32 text-center">
            <div className="w-[1px] h-24 bg-gradient-to-b from-secondary to-transparent mx-auto mb-8"></div>
            <span className="font-label uppercase tracking-[0.4em] text-secondary text-sm mb-6 block">
              Grodencia
            </span>
            <h1 className="text-6xl md:text-8xl font-headline font-bold text-primary tracking-tighter leading-tight mb-8">
              A Legacy of
              <br />
              <span className="italic text-secondary font-light">
                Sovereign Spaces
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-on-surface-variant font-light max-w-3xl mx-auto leading-relaxed">
              A premier integrated company redefining construction, interior
              design, and premium building materials across India.
            </p>
          </div>
        </section>

        {/* The Manifesto / Brand Story */}
        <section className="py-32 bg-surface">
          <div className="max-w-[1920px] mx-auto px-8 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-sm font-label uppercase tracking-[0.3em] text-secondary mb-6 flex items-center gap-4">
                <span className="w-12 h-[1px] bg-secondary"></span> The
                Manifesto
              </h2>
              <h3 className="text-4xl md:text-5xl font-headline text-primary mb-10 leading-tight">
                We do not build houses. <br />
                We construct{" "}
                <span className="text-secondary italic">legacies.</span>
              </h3>
              <div className="space-y-6 text-on-surface-variant text-lg font-light leading-relaxed">
                <p>
                  GRODENCIA is a premier integrated company specializing in
                  construction, interior designing, and premium building
                  materials. Founded with a vision to redefine modern
                  architecture and design excellence, GRODENCIA offers a
                  complete range of services to transform spaces into
                  masterpieces of luxury and functionality.
                </p>
                <p>
                  Our organization operates as a one-stop destination for
                  residential, commercial, and corporate projects — offering
                  end-to-end solutions that include conceptual planning,
                  architectural design, interior execution, and supply of
                  world-class building materials and interiors.
                </p>
                <p>
                  With a focus on innovation, precision, and sophistication, we
                  are committed to delivering projects that exceed expectations
                  in both aesthetics and performance.
                </p>
              </div>
              <div className="mt-12 flex items-center gap-6">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZG9-0LVvM7v37ef2ghkZEtAjOugllqrRmPlhupjmX9Qugh78gC-DAtBPCpH9O6FH5QhNsL8k7pnaGyPrPlzDf-y32LJe1_4jmnfcRjdJvYQmIL_yMxqmjCGlXqwcfD8RX9osSOvRuP2izIQAIe56YAtcu8JxxoN0CvW4FBDM_z0YJfhjbVYnIypAoQGaJuEySedU3FykcotmC0kp4v8DzP2TdEgNjqR22Szqw6EpJ7Dwj8lwdEl87l-XFteNWryh7H8Hx_0ldsVEN"
                  alt="Founder"
                  className="h-16 w-16 object-cover rounded-full grayscale border border-secondary"
                />
                <div>
                  <p className="font-headline font-bold text-primary text-xl">
                    Grodencia
                  </p>
                  <p className="font-label text-xs uppercase tracking-widest text-secondary">
                    Lucknow, Uttar Pradesh
                  </p>
                </div>
              </div>
            </div>
            <div className="relative group perspective">
              <div className="absolute inset-0 bg-secondary/10 translate-x-6 translate-y-6 rounded-sm"></div>
              <img
                className="w-full h-[800px] object-cover rounded-sm relative z-10 transition-transform duration-1000 group-hover:rotate-1"
                src="./about-us-image.png"
                alt="Architectural Detail"
              />
              <div className="absolute -left-12 top-1/2 -translate-y-1/2 z-20 glass-card p-10 hidden md:block border-l-[3px] border-secondary">
                <span className="material-symbols-outlined text-secondary text-4xl mb-4 block">
                  domain
                </span>
                <p className="font-headline text-2xl text-primary font-bold mb-2">
                  25 Years
                </p>
                <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
                  Of Absolute Precision
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Philosophy Section (Dark Mode) */}
        <section className="py-32 bg-[#050a17] text-white overflow-hidden relative">
          {/* Ambient Lighting */}
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="max-w-[1920px] mx-auto px-8 md:px-16 relative z-10">
            <div className="text-center mb-20">
              <h2 className="text-secondary font-bold tracking-[0.3em] text-xs uppercase mb-4">
                Our Tenets
              </h2>
              <h3 className="text-5xl font-headline">
                The Pillars of Excellence
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Tenet 1 */}
              <div className="p-10 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                <span className="material-symbols-outlined text-5xl text-secondary mb-8 block transition-transform group-hover:-translate-y-2">
                  diamond
                </span>
                <h4 className="text-2xl font-headline font-bold mb-4">
                  Uncompromising Sourcing
                </h4>
                <p className="text-white/60 leading-relaxed font-light">
                  We reject mediocrity. If a material does not meet our profound
                  standards of durability and aesthetic rarity, it does not
                  enter our supply chain.
                </p>
              </div>

              {/* Tenet 2 */}
              <div className="p-10 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group relative -translate-y-0 md:-translate-y-8">
                <span className="material-symbols-outlined text-5xl text-secondary mb-8 block transition-transform group-hover:-translate-y-2">
                  architecture
                </span>
                <h4 className="text-2xl font-headline font-bold mb-4">
                  Art and Engineering
                </h4>
                <p className="text-white/60 leading-relaxed font-light">
                  A home must not only survive a century; it must look beautiful
                  doing it. We balance intense structural engineering with
                  poetic interior design.
                </p>
              </div>

              {/* Tenet 3 */}
              <div className="p-10 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                <span className="material-symbols-outlined text-5xl text-secondary mb-8 block transition-transform group-hover:-translate-y-2">
                  handshake
                </span>
                <h4 className="text-2xl font-headline font-bold mb-4">
                  Fiduciary Ethics
                </h4>
                <p className="text-white/60 leading-relaxed font-light">
                  We act as the ultimate fiduciaries for your legacy. Complete
                  financial transparency, timeline adherence, and an absolute
                  commitment to privacy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* The Artisans (Leadership / Team) */}
        {/* <section className="py-32 bg-surface-container-low relative">
          <div className="max-w-[1920px] mx-auto px-8 md:px-16">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-outline-variant/20 pb-10">
              <div>
                <h2 className="text-secondary font-bold tracking-[0.3em] text-xs uppercase mb-4">
                  The Collective
                </h2>
                <h3 className="text-5xl font-headline text-primary">
                  Master Architects
                </h3>
              </div>
              <p className="max-w-md text-on-surface-variant mt-6 md:mt-0">
                Meet the visionaries who translate ambition into steel, glass,
                and marble.
              </p>
            </div> */}

        {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-8"> */}
        {/* Member 1 */}
        {/* <div className="group relative overflow-hidden rounded-xl aspect-[3/4]">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB75ZLClu3d__-WXgYtLlgj_lKwSATxXjaKk5RWwr9ZVn1IA1XjACHd5oX7G-BTtHnDViIX6stJrAwR_kcushmPMCAGY7foOUiZP9xkSqZSthQxPeAd1UaG9DIhZs9NDvKByw1hpLj43j5GG9LrL436ApEpcEULb5UDDqCy5xv_Y0JmWpIKCpUwOdUjmxDItrpqwvVW77Nxpwgt2ENB9V5aEsn2Y_RYIR01R8CZtvQMzGI7s2ctTzYic-CuciHO-eKk5Qp_-xV5suKK"
                  alt="Director of Architecture"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent flex flex-col justify-end p-8 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-surface font-headline text-2xl font-bold">
                    Rajiv Sharma
                  </h4>
                  <p className="text-secondary font-label text-xs uppercase tracking-widest mt-2 mb-4">
                    Director of Structural Design
                  </p>
                  <div className="h-[1px] w-12 bg-secondary mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200"></div>
                  <p className="text-surface/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-300">
                    With over 18 years of experience in residential and
                    commercial construction across Uttar Pradesh and Delhi NCR.
                  </p>
                </div>
              </div> */}

        {/* Member 2 */}
        {/* <div className="group relative overflow-hidden rounded-xl aspect-[3/4]">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTH8UfE9S9p0oQhO0wP7PZ-H9LqZ7eEks97d-rIFsM7_81kO7G4xNlEXJgN5o7W9j8z15M_9B3A7j7H5K7Z9oU-J6W4c4x2H4g2V99GZhF8O3S2b1UuF-qYFqU6G0R8K_61Xv7_u_7hI4g5Qv5B-_r2s7-F2b5K3m42x-0xZ4eYn2A2V3n44d4tQf5UuA1uI-VnbwU2VfS8B4-d4yQoJ8G9K1v2wL2rX2gH6K-kZ9h8b_"
                  alt="Head of Interiors"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent flex flex-col justify-end p-8 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-surface font-headline text-2xl font-bold">
                    Priya Verma
                  </h4>
                  <p className="text-secondary font-label text-xs uppercase tracking-widest mt-2 mb-4">
                    Head of Interior Design
                  </p>
                  <div className="h-[1px] w-12 bg-secondary mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200"></div>
                  <p className="text-surface/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-300">
                    Specialist in luxury residential interiors, blending
                    classical Indian aesthetics with contemporary design
                    sensibilities.
                  </p>
                </div>
              </div> */}

        {/* Member 3 */}
        {/* <div className="group relative overflow-hidden rounded-xl aspect-[3/4]">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmghbylxE1awUod-B9ynqc-2nx7OatWKa0JJcuXTHyleKjynrRuIe3K_wkmHPP0bMxqswWqBYCEHcP_LQfGxix1FJJAbz3Kgxzy4IGg__jEcH5bPiGiU1JwajL_qWsQTAa0IC7T3iOsHS0J8q71nfA1e6iqXdjyD35hTiEOOtFzG0zTBw4UMijiFYb58qYuJHeODEaOsPenkY7P3HSE_sZGTYehzCkmuLMbnYqibbz_ncfLfs9R5VuhyMuHIkgOb91xwxfBnnSpIek"
                  alt="Chief Eng"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent flex flex-col justify-end p-8 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-surface font-headline text-2xl font-bold">
                    Anil Gupta
                  </h4>
                  <p className="text-secondary font-label text-xs uppercase tracking-widest mt-2 mb-4">
                    Chief Procurement & Operations
                  </p>
                  <div className="h-[1px] w-12 bg-secondary mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200"></div>
                  <p className="text-surface/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-300">
                    Overseeing end-to-end material sourcing and project delivery
                    across residential, commercial, and corporate developments.
                  </p>
                </div>
              </div> */}
        {/* </div> */}
        {/* </div> */}
        {/* </section> */}
      </main>
      <Footer />
    </div>
  );
}
