import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Showcase() {
  return (
    <div className="bg-background text-on-surface font-body selection:bg-secondary-container selection:text-on-secondary-container">
      <Header />
      <main className="pt-32 pb-24">
        {/* Hero Header Section */}
        <header className="px-8 max-w-[1920px] mx-auto mb-20 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <span className="font-label uppercase tracking-[0.3em] text-secondary text-xs mb-4 block">
                Excellence in Craft
              </span>
              <h1 className="text-5xl md:text-7xl font-headline font-bold text-primary tracking-tighter leading-tight mb-6">
                The Curated Collection
              </h1>
              <p className="text-xl text-on-surface-variant font-body leading-relaxed max-w-xl">
                Exclusive architectural elements for the sovereign home. A
                definitive selection of global artistry tailored for the
                discerning estate.
              </p>
            </div>
            <div className="flex gap-4 pb-2">
              <button className="p-3 border border-outline-variant rounded-full hover:border-secondary transition-colors">
                <span className="material-symbols-outlined">filter_list</span>
              </button>
              <span className="text-sm font-label uppercase tracking-widest text-on-surface-variant self-center">
                Filter Collections
              </span>
            </div>
          </div>
        </header>

        {/* Category Navigation & Filters */}
        <section className="px-8 max-w-[1920px] mx-auto mb-16">
          <div className="flex flex-wrap gap-8 items-center border-b border-outline-variant/20 pb-8">
            <button className="font-label uppercase tracking-widest text-xs text-secondary border-b-2 border-secondary pb-4">
              All Curations
            </button>
            <button className="font-label uppercase tracking-widest text-xs text-on-surface-variant hover:text-primary transition-colors pb-4">
              Premium Tiles
            </button>
            <button className="font-label uppercase tracking-widest text-xs text-on-surface-variant hover:text-primary transition-colors pb-4">
              Designer Lighting
            </button>
            <button className="font-label uppercase tracking-widest text-xs text-on-surface-variant hover:text-primary transition-colors pb-4">
              Luxury Sanitaryware
            </button>
            <button className="font-label uppercase tracking-widest text-xs text-on-surface-variant hover:text-primary transition-colors pb-4">
              Architectural Hardware
            </button>
            <div className="ml-auto flex items-center gap-6 bg-surface-container-low px-6 py-3 rounded-full">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  defaultChecked
                  className="text-secondary focus:ring-secondary w-3 h-3"
                  name="style"
                  type="radio"
                />
                <span className="text-[10px] font-label uppercase tracking-widest">
                  Modern
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  className="text-secondary focus:ring-secondary w-3 h-3"
                  name="style"
                  type="radio"
                />
                <span className="text-[10px] font-label uppercase tracking-widest">
                  Royal
                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  className="text-secondary focus:ring-secondary w-3 h-3"
                  name="style"
                  type="radio"
                />
                <span className="text-[10px] font-label uppercase tracking-widest">
                  Classic
                </span>
              </label>
            </div>
          </div>
        </section>

        {/* Product Gallery Grid */}
        <section className="px-8 max-w-[1920px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
            {/* Product Card 1: Large Featured */}
            <div className="lg:col-span-8 group">
              <div className="relative overflow-hidden aspect-[16/9] rounded-sm bg-surface-container mb-6">
                <img
                  alt="Luxury Marble Flooring"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpOQWefokL12TnYph2obhGabO4xqp-169pqd5ANwfh6A37PdRGbOSjJnkpAYvhzaLwCIZM7VgSmHe6q1RZxErIgkG0oJrO9EEGsZja5a5yJpjrHe7DJ42zOAKhk-QMwN7-OwmqFJ0Ge3pr0iXAEZGUye3_Wh4suDslFotcvz5kQ31li7z672PtzXP50wR6gphrk8gDRHQdGViBoO1Lw4x9Tqc8fPkMMrQZ_AyrFib3p5tvuyGaO45kNH8wvM25JjCZVScmWAYgtdsH"
                />
                <div className="absolute bottom-0 left-0 w-full p-8 glass-nav bg-surface/40 flex justify-between items-end">
                  <div>
                    <span className="text-[10px] font-label uppercase tracking-[0.2em] text-secondary mb-2 block">
                      Premium Tiles
                    </span>
                    <h3 className="text-3xl font-headline font-bold text-primary">
                      Imperial Calacatta Slab
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-secondary font-headline text-2xl">
                      From $420/sqm
                    </span>
                    <p className="text-[10px] font-label uppercase tracking-widest text-on-surface opacity-60">
                      Bespoke sizing available
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Card 2 */}
            <div className="lg:col-span-4 group">
              <div className="relative overflow-hidden aspect-[4/5] rounded-sm bg-surface-container mb-6">
                <img
                  alt="Designer Chandelier"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDV5gnddNiCaQZZUcHxge8f-EpHaN5bxbEt4FL9Zk3QcI61RYyEfdbt5W4SX2zSUGDYJd_yrAOOY_QRENxOA-kdVFwtwvapKn7JvMH1fvrIpWsOvmRkZrBo6TMBeIm1wKicqRsNUKwU8XfqKh2vY8VdmwWFGsdIOX1GbJ1J-IemM3Zc23xBjqV2ozYCl-GeiKwK2cEY1E7jsQqu2HlnVDl0xrZtVxF92iAn0WFQKzlCZtN9qtrdqtZlXS4rsemVTH97LY22kCrst4EM"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-secondary text-on-secondary px-3 py-1 rounded-full text-[10px] font-label uppercase tracking-widest">
                    New Entry
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-label uppercase tracking-[0.2em] text-secondary mb-2 block">
                Designer Lighting
              </span>
              <h3 className="text-xl font-headline font-bold text-primary mb-2">
                Aurelian Orbit Chandelier
              </h3>
              <p className="text-secondary font-headline text-lg">$12,400</p>
            </div>

            {/* Product Card 3 */}
            <div className="lg:col-span-4 group">
              <div className="relative overflow-hidden aspect-square rounded-sm bg-surface-container mb-6">
                <img
                  alt="Luxury Hardware"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQf1iHr5C9qnzYYLXPyghSOTcDdbFU74eog9Eedy-QceSTm-hfN0WZyNeWDbTOIm29D1fD36WQqi6H_9LL7IeolgPQSEnuiT_h--VXKvZ3jk7mtZQBuRRAQXMX_jdO2BRlWbwXNzX4iZ8v7WsQ7TijljLQF7dr9rW1zAQhlNHqOneRm8AalcMjFOdlGT7kRBYEn-QvOcfM3jT13nMi02RRx4geTOLQTX1y7k2QTSPxm7N8rfkuw8Q1qGunedhPKH2IZmHMlG8i8YkW"
                />
              </div>
              <span className="text-[10px] font-label uppercase tracking-[0.2em] text-secondary mb-2 block">
                Architectural Hardware
              </span>
              <h3 className="text-xl font-headline font-bold text-primary mb-2">
                Heritage Brass Lever Set
              </h3>
              <p className="text-secondary font-headline text-lg">
                $850 / Pair
              </p>
            </div>

            {/* Product Card 4 */}
            <div className="lg:col-span-4 group">
              <div className="relative overflow-hidden aspect-square rounded-sm bg-surface-container mb-6">
                <img
                  alt="Luxury Bathroom"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5tJtS2HWsf8Lj1fxqo0b3jiZdPL4bP6NmZ2KrFkhh9jsYuNR7bBI0VZ-RqITmyH6iFOx5MoQILt4AQHPFOBWNYbxBYdGYCFIQ3lMq-8MEw07OoKTQ7_Xh3KATn8eNX8h52vOTaMNsl18ZTnKL7XCKxlMGSDr-xXMPQuRM9DCR_m9ySwlgTFuAbOxSS2pvSg278xOSBQHC3ycNFmyys5a9mzs1_FjMxm7Q-wTmsnKOHzRHelgLmmSPhtiuShhlC-s7wed4sCCE0JwK"
                />
              </div>
              <span className="text-[10px] font-label uppercase tracking-[0.2em] text-secondary mb-2 block">
                Luxury Sanitaryware
              </span>
              <h3 className="text-xl font-headline font-bold text-primary mb-2">
                Obsidian Monolith Tub
              </h3>
              <p className="text-secondary font-headline text-lg">$18,900</p>
            </div>

            {/* Product Card 5 */}
            <div className="lg:col-span-4 group">
              <div className="relative overflow-hidden aspect-square rounded-sm bg-surface-container mb-6">
                <img
                  alt="Luxury Tile"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4QH4LMNReM5XhobackeoiaL2oMWAmrWw8_Y9QoohKEXX6843l1zeDeescXK4BkB2qbTG5dHB0beBrnYaKhN0nNp31479UQhDisO5QFCJ7p6VGG85BRguxob78QaF8WBwEuNODChltOx3QBRPQgmEhg42rqW70-aH6Xw5hhawXUqNZDFNaSLOG6UqIVhBLxmJxuyLaAHTKJddwpf2h0-_9XcMndlyXw7mfFfTBxyR6Gmf-hgrMfx_SeXa3OGQ5aAsEPybLStFyXa9H"
                />
              </div>
              <span className="text-[10px] font-label uppercase tracking-[0.2em] text-secondary mb-2 block">
                Premium Tiles
              </span>
              <h3 className="text-xl font-headline font-bold text-primary mb-2">
                Veridian Inlay Mosaic
              </h3>
              <p className="text-secondary font-headline text-lg">$580/sqm</p>
            </div>
          </div>
        </section>

        {/* Comprehensive Products Directory (Bento Grid) */}
        <section className="mt-32 px-8 max-w-[1920px] mx-auto">
          <div className="text-center md:text-left mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-outline-variant/20 pb-8">
            <div>
              <span className="font-label uppercase tracking-[0.3em] text-secondary text-xs mb-4 block">
                Complete Procurement
              </span>
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary tracking-tighter">
                The Sovereign Material Index
              </h2>
            </div>
            <p className="text-on-surface-variant max-w-md text-sm md:text-base leading-relaxed">
              A complete index of architectural components, finishes, and
              technical integrations available for bespoke sourcing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[250px]">
            {[
              {
                title: "Bath Works",
                spanCls: "md:col-span-8 md:row-span-2 min-h-[500px]",
                image:
                  "https://i.pinimg.com/1200x/f7/42/7e/f7427ebda8c8c89becf8ab20ebec3b5c.jpg",
                items: [
                  "Jacuzzi",
                  "Bathtub",
                  "Swimming Pool",
                  "Fittings",
                  "Cabin",
                ],
                icon: "hot_tub",
              },
              {
                title: "Hardware",
                spanCls: "md:col-span-4 md:row-span-1 min-h-[250px]",
                image:
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuBQf1iHr5C9qnzYYLXPyghSOTcDdbFU74eog9Eedy-QceSTm-hfN0WZyNeWDbTOIm29D1fD36WQqi6H_9LL7IeolgPQSEnuiT_h--VXKvZ3jk7mtZQBuRRAQXMX_jdO2BRlWbwXNzX4iZ8v7WsQ7TijljLQF7dr9rW1zAQhlNHqOneRm8AalcMjFOdlGT7kRBYEn-QvOcfM3jT13nMi02RRx4geTOLQTX1y7k2QTSPxm7N8rfkuw8Q1qGunedhPKH2IZmHMlG8i8YkW",
                items: ["Handles & Locks", "Tools", "Hinges", "Traps"],
                icon: "hardware",
              },
              {
                title: "Air Conditioning",
                spanCls: "md:col-span-4 md:row-span-1 min-h-[250px]",
                image:
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuCTLJjBtUF0qHpC2zsazuMrQ0a1sixVi0nOfD-rW_oP01-PItZ1VuT38mpTCXsLBfJjt8UWJsVyvex1YNCGQ7eA3LjDJq_oR1XTuYLq-WqnTZQfKhLMdcSSX3MC6cYU9dPDOrmZhU9xeYpgFJdI-dk1iJ555jNbcW7Vn4792N_e-T4fUMA6H_O0hUhlxSevsaf2_EB56OohBt-zZK9L3_M94UGxXXDrBxL_ngfsvrLepfGuxtEuSyWJvTV0KsVInGcSyfRzWequinws",
                items: ["Chillers", "VRF AC", "Split", "Window"],
                icon: "ac_unit",
              },
              {
                title: "Luxury Kitchen",
                spanCls: "md:col-span-6 md:row-span-2 min-h-[500px]",
                image:
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuCmghbylxE1awUod-B9ynqc-2nx7OatWKa0JJcuXTHyleKjynrRuIe3K_wkmHPP0bMxqswWqBYCEHcP_LQfGxix1FJJAbz3Kgxzy4IGg__jEcH5bPiGiU1JwajL_qWsQTAa0IC7T3iOsHS0J8q71nfA1e6iqXdjyD35hTiEOOtFzG0zTBw4UMijiFYb58qYuJHeODEaOsPenkY7P3HSE_sZGTYehzCkmuLMbnYqibbz_ncfLfs9R5VuhyMuHIkgOb91xwxfBnnSpIek",
                items: [
                  "Modular",
                  "Classical",
                  "Professional",
                  "Chimney",
                  "Sinks",
                ],
                icon: "kitchen",
              },
              {
                title: "Electrical Items",
                spanCls: "md:col-span-6 md:row-span-1 min-h-[250px]",
                image:
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuDV5gnddNiCaQZZUcHxge8f-EpHaN5bxbEt4FL9Zk3QcI61RYyEfdbt5W4SX2zSUGDYJd_yrAOOY_QRENxOA-kdVFwtwvapKn7JvMH1fvrIpWsOvmRkZrBo6TMBeIm1wKicqRsNUKwU8XfqKh2vY8VdmwWFGsdIOX1GbJ1J-IemM3Zc23xBjqV2ozYCl-GeiKwK2cEY1E7jsQqu2HlnVDl0xrZtVxF92iAn0WFQKzlCZtN9qtrdqtZlXS4rsemVTH97LY22kCrst4EM",
                items: ["Wiring", "Switches", "Transformers"],
                icon: "electrical_services",
              },
              {
                title: "Tiles & Granite",
                spanCls: "md:col-span-6 md:row-span-1 min-h-[250px]",
                image:
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuC4QH4LMNReM5XhobackeoiaL2oMWAmrWw8_Y9QoohKEXX6843l1zeDeescXK4BkB2qbTG5dHB0beBrnYaKhN0nNp31479UQhDisO5QFCJ7p6VGG85BRguxob78QaF8WBwEuNODChltOx3QBRPQgmEhg42rqW70-aH6Xw5hhawXUqNZDFNaSLOG6UqIVhBLxmJxuyLaAHTKJddwpf2h0-_9XcMndlyXw7mfFfTBxyR6Gmf-hgrMfx_SeXa3OGQ5aAsEPybLStFyXa9H",
                items: ["Ceramic", "Natural Marble", "Composite"],
                icon: "grid_view",
              },
              {
                title: "Chrome Plated",
                spanCls: "md:col-span-4 md:row-span-1 min-h-[250px]",
                image:
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuBpOQWefokL12TnYph2obhGabO4xqp-169pqd5ANwfh6A37PdRGbOSjJnkpAYvhzaLwCIZM7VgSmHe6q1RZxErIgkG0oJrO9EEGsZja5a5yJpjrHe7DJ42zOAKhk-QMwN7-OwmqFJ0Ge3pr0iXAEZGUye3_Wh4suDslFotcvz5kQ31li7z672PtzXP50wR6gphrk8gDRHQdGViBoO1Lw4x9Tqc8fPkMMrQZ_AyrFib3p5tvuyGaO45kNH8wvM25JjCZVScmWAYgtdsH",
                items: ["Faucets", "Mixers", "Shower Heads"],
                icon: "water_drop",
              },
              {
                title: "Sanitary",
                spanCls: "md:col-span-4 md:row-span-1 min-h-[250px]",
                image:
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuAZG9-0LVvM7v37ef2ghkZEtAjOugllqrRmPlhupjmX9Qugh78gC-DAtBPCpH9O6FH5QhNsL8k7pnaGyPrPlzDf-y32LJe1_4jmnfcRjdJvYQmIL_yMxqmjCGlXqwcfD8RX9osSOvRuP2izIQAIe56YAtcu8JxxoN0CvW4FBDM_z0YJfhjbVYnIypAoQGaJuEySedU3FykcotmC0kp4v8DzP2TdEgNjqR22Szqw6EpJ7Dwj8lwdEl87l-XFteNWryh7H8Hx_0ldsVEN",
                items: ["Toilets", "Wash Basins", "Bidets"],
                icon: "wc",
              },
              {
                title: "Glass & Boards",
                spanCls: "md:col-span-4 md:row-span-1 min-h-[250px]",
                image:
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuAMs7rSowZDEe5L3ZzH3QhG6L3pAte_xQkFmHhYp_oONLnjw9tPZ_MhhH2d6DngZJ2nB71QkQ0sYhFmJ0j9Fh71wnt35t1G2o_i5f8u-8rAolv5OIfWlFEx815-5z_pB4OQhlsN_mrdQfPZ7L1w2XgR11XEQE-f9d-oHn0uP0qINeM9aBqI1uX7zQY4PmdS6u_TzC_UqXn4L_H-oQk0O97T3RkH46zW-b2H5GgM_iONhWd-QeUhmM2i8Y00PjJvH2iSgX0B",
                items: ["Toughened", "Laminated", "Acrylic"],
                icon: "window",
              },
              {
                title: "Precast Cement",
                spanCls: "md:col-span-4 md:row-span-1 min-h-[250px]",
                image:
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuB75ZLClu3d__-WXgYtLlgj_lKwSATxXjaKk5RWwr9ZVn1IA1XjACHd5oX7G-BTtHnDViIX6stJrAwR_kcushmPMCAGY7foOUiZP9xkSqZSthQxPeAd1UaG9DIhZs9NDvKByw1hpLj43j5GG9LrL436ApEpcEULb5UDDqCy5xv_Y0JmWpIKCpUwOdUjmxDItrpqwvVW77Nxpwgt2ENB9V5aEsn2Y_RYIR01R8CZtvQMzGI7s2ctTzYic-CuciHO-eKk5Qp_-xV5suKK",
                items: ["Blocks", "GRC Works", "Cement Tiles"],
                icon: "foundation",
              },
              {
                title: "Doors & Windows",
                spanCls: "md:col-span-4 md:row-span-1 min-h-[250px]",
                image:
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuDOpp9cS6ZWaM3o_wIhnCQq7dkOqEl8A90fKOqnLHP8MSF0PkLHizEMdp0G01KsoFNH64HBog_lff9fiMfKEG-yMY-5wovCSekeK9td2R5BIQnrVqkqwhfRG0j8M7gvEb72IANnWaZE9oCP8AIRQccV-13O1sgRk9eOG9gUk13J8TDs5dAbsOgwn7Yix3RP7phBeppZwvPTsinwGLAJDW_A9j_aj1Q11hzca8vxwcmH80CSV8qQw4o_hp4eZB5_vgaZNH8B4N_2UXkC",
                items: ["UPVC", "Wooden", "Aluminium"],
                icon: "door_front",
              },
              {
                title: "Interiors",
                spanCls: "md:col-span-4 md:row-span-1 min-h-[250px]",
                image:
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuBuC3eSi0oanF57Q4P7DPoY7Q2jjaixYR8Z6WHast8AlnLs2tVV-FaehlDttF5om7_qNj_H1aDJKqWct9N-5fZchQGNFjbXMVGAXWDOd-7VlgJDcPKHmdBWEahSiLdsL7EARfF5eftsDhj4O9YfbkXdFxgke_pJiYnRq2zF_YJikIrEg3LK2Q44Lnl376hnpYMBulpUuA4wF4c9w0BHqlKOLnfmr3G_E7Ff-93_wJitD3GAh5NuUAinkyZUCxMzvdMek9PvBHCS0i5B",
                items: ["Wallpapers", "Epoxy Flooring", "Chandelier"],
                icon: "format_paint",
              },
            ].map((category, idx) => (
              <div
                key={idx}
                className={`relative group overflow-hidden rounded-2xl bg-surface shadow-lg ${category.spanCls}`}
              >
                <img
                  src={category.image}
                  alt={category.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1b3d]/95 via-[#0d1b3d]/40 to-transparent"></div>

                <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col justify-end h-full z-10 transition-transform duration-700 md:translate-y-6 group-hover:translate-y-0">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-secondary/20 backdrop-blur-md border border-secondary/30 flex items-center justify-center text-secondary shrink-0 group-hover:bg-secondary group-hover:text-on-secondary transition-colors duration-500">
                      <span className="material-symbols-outlined">
                        {category.icon}
                      </span>
                    </div>
                    <h3 className="font-headline text-2xl md:text-3xl font-bold text-white leading-tight">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {category.items.map((item, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-label uppercase tracking-widest text-[#0d1b3d] bg-[#fcf9f2] bg-opacity-90 backdrop-blur-md px-3 py-1.5 rounded-sm shadow-xl font-bold cursor-default"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-32 px-8 max-w-[1920px] mx-auto">
          <div className="royal-gradient rounded-xl p-16 md:p-24 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="grid grid-cols-12 h-full w-full">
                <div className="border-r border-white/20 h-full"></div>
                <div className="border-r border-white/20 h-full"></div>
                <div className="border-r border-white/20 h-full"></div>
                <div className="border-r border-white/20 h-full"></div>
                <div className="border-r border-white/20 h-full"></div>
                <div className="border-r border-white/20 h-full"></div>
                <div className="border-r border-white/20 h-full"></div>
                <div className="border-r border-white/20 h-full"></div>
                <div className="border-r border-white/20 h-full"></div>
                <div className="border-r border-white/20 h-full"></div>
                <div className="border-r border-white/20 h-full"></div>
              </div>
            </div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-headline text-white mb-8 leading-tight">
                Can't find exactly what your project demands?
              </h2>
              <p className="text-on-primary-container text-lg mb-12 font-body italic opacity-80">
                Our sovereign sourcing network extends beyond the gallery,
                accessing exclusive quarries and workshops worldwide.
              </p>
              <button className="bg-secondary text-white px-12 py-5 rounded-md font-label uppercase tracking-widest text-sm hover:bg-secondary/90 transition-all shadow-[0_10px_30px_rgba(115,91,37,0.3)]">
                Inquire for Bespoke Sourcing
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
