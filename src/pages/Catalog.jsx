import { useState, useMemo } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const catalogData = [
  {
    id: "building-materials",
    name: "Building Materials",
    img: "https://i.pinimg.com/736x/83/ba/08/83ba08e4fe207f9260862dce4f575a7c.jpg",
    items: [
      { name: "Cement", img: "./products/building-materials/cement.png" },
      { name: "Gravels", img: "./products/building-materials/gravels.png" },
      { name: "TMT Steel", img: "./products/building-materials/tmt steel.png" },
      { name: "Bricks", img: "./products/building-materials/bricks.png" },
      { name: "Red Sand", img: "./products/building-materials/redsand.png" },
      {
        name: "White sand",
        img: "./products/building-materials/whitesand.png",
      },
    ],
  },
  {
    id: "boards-ply",
    name: "Boards & Ply",
    img: "https://i.pinimg.com/736x/db/8d/75/db8d754c539993f762049abc9a7d6243.jpg",
    items: [
      { name: "Plywood", img: "./products/boards-ply/plywood.png" },
      { name: "Mica", img: "./products/boards-ply/mica.png" },
      { name: "HDHMR", img: "./products/boards-ply/hdhmr.png" },
      { name: "MDF", img: "./products/boards-ply/mdf.png" },
      {
        name: "Particle Board",
        img: "./products/boards-ply/particle-board.png",
      },
      { name: "Block Board", img: "./products/boards-ply/block-board.png" },
      { name: "OSB", img: "./products/boards-ply/osb.png" },
    ],
  },
  {
    id: "paints-putty",
    name: "Paints & Putty",
    img: "https://i.pinimg.com/736x/40/dc/91/40dc912d2694d282ac251a5176a936f1.jpg",
    items: [
      {
        name: "Latex / Water Based Paint",
        img: "./products/paints-putty/latex-water-based-paint.png",
      },
      {
        name: "Oil Based Paint",
        img: "./products/paints-putty/oil-based-paint.png",
      },
      {
        name: "Acrylic Paint",
        img: "./products/paints-putty/acrylic-paint.png",
      },
      { name: "Enamel Paint", img: "./products/paints-putty/enamel-paint.png" },
      { name: "Chalk Paint", img: "./products/paints-putty/chalk-paint.png" },
      { name: "Epoxy Paint", img: "./products/paints-putty/epoxy-paint.png" },
      {
        name: "Distemper Paint",
        img: "./products/paints-putty/distemper-paint.png",
      },
      {
        name: "Textured Paint",
        img: "./products/paints-putty/textured-paint.png",
      },
      {
        name: "Cement Based Putty",
        img: "./products/paints-putty/cement-based-putty.png",
      },
      { name: "Gypsum Putty", img: "./products/paints-putty/gypsum-putty.png" },
      {
        name: "Waterproof Putty",
        img: "./products/paints-putty/water-proof-putty.png",
      },
      { name: "Epoxy Putty", img: "./products/paints-putty/epoxy-putty.png" },
      { name: "Wood Putty", img: "./products/paints-putty/wood-putty.png" },
      {
        name: "Glazing Putty",
        img: "./products/paints-putty/glazing-putty.png",
      },
      {
        name: "Acrylic Putty",
        img: "./products/paints-putty/acrylic-putty.png",
      },
    ],
  },
  {
    id: "bath-works",
    name: "Bath Works",
    img: "https://i.pinimg.com/736x/62/98/d4/6298d492f90a84f3ba8bdb7508203cb9.jpg",
    items: [
      { name: "Jacuzzi", img: "./products/bath-works/jacuzzi.PNG" },
      { name: "Bathtub", img: "./products/bath-works/bathtub.PNG" },
      { name: "Swimming Pool", img: "./products/bath-works/swimming-pool.PNG" },
      { name: "Bath Fittings", img: "./products/bath-works/bath-fittings.PNG" },
      { name: "Bath Cabin", img: "./products/bath-works/bath-cabin.PNG" },
    ],
  },
  {
    id: "hardware",
    name: "Hardware",
    img: "https://i.pinimg.com/1200x/2a/af/0e/2aaf0e5d90f4654acfea06a33935a776.jpg",
    items: [
      {
        name: "Handles, Locks & Door Closers",
        img: "./products/hardware/handles.png",
      },
      {
        name: "Plumber, Carpenter, Civil & Painting Tools and Adhesives",
        img: "./products/hardware/plumber-carpentor-adhesive.png",
      },
      {
        name: "Nails, Screws, Bolts, Anchors, Washers, Hinges & Latches",
        img: "./products/hardware/nails-screw.png",
      },
      {
        name: "Faucets, Pipes, Fittings, Toilet Parts",
        img: "./products/hardware/faucets-pipe.png",
      },
      {
        name: "Wall Hooks, Shelf Brackets, Tie Down, Chains",
        img: "./products/hardware/wall-hooks.png",
      },
      {
        name: "Taps, Basic Construction Tools",
        img: "./products/hardware/taps-pipes.png",
      },
      { name: "Water Tanks", img: "./products/hardware/tanks.png" },
    ],
  },
  {
    id: "air-conditioning",
    name: "Air Conditioning",
    img: "https://i.pinimg.com/736x/64/06/e0/6406e099c408ee65a574c6dbab3af127.jpg",
    items: [
      { name: "Chiller AC", img: "./products/air-coolers/chillers.PNG" },
      { name: "VRF AC", img: "./products/air-coolers/vrf ac.PNG" },
      { name: "Duct-able AC", img: "./products/air-coolers/duct-able-ac.PNG" },
      { name: "Cassette AC", img: "./products/air-coolers/cassete-ac.PNG" },
      { name: "Split AC", img: "./products/air-coolers/split-ac.PNG" },
      { name: "Window AC", img: "./products/air-coolers/window-ac.PNG" },
    ],
  },
  {
    id: "elevators",
    name: "Elevators / Lifts",
    img: "https://i.pinimg.com/736x/1f/d0/f2/1fd0f2ef51000d0fd7046d591e83d4bf.jpg",
    items: [
      {
        name: "Passenger Lifts",
        img: "./products/hardware/passenger-lift.png",
      },
      {
        name: "Goods / Freight Lifts",
        img: "./products/hardware/goods-lift.png",
      },

      { name: "Stair Lifts", img: "./products/hardware/stair-lift.png" },
      { name: "Service Lifts", img: "./products/hardware/service-lifts.png" },
      { name: "Escalators", img: "./products/hardware/escalator.png" },
    ],
  },
  {
    id: "electrical",
    name: "Electrical Items",
    img: "https://i.pinimg.com/736x/21/0c/4f/210c4fc55bcfabf23e9f7df4a9469da1.jpg",
    items: [
      { name: "Wires", img: "./products/electricals/wires.png" },
      {
        name: "Switches, Sockets",
        img: "./products/electricals/switches-sockets.png",
      },
      {
        name: "Power Distribution & Protection",
        img: "./products/electricals/power-distribution.png",
      },
      { name: "Lights", img: "./products/electricals/lights.png" },
      {
        name: "Tools and Testing Equipments",
        img: "./products/electricals/tools-and-testing.png",
      },
      {
        name: "Chandelier / Jhumer",
        img: "./products/electricals/jhumers.png",
      },
      { name: "Fancy Lights", img: "./products/electricals/fancy-light.png" },
    ],
  },
  {
    id: "tiles-granite",
    name: "Tiles & Granite",
    img: "https://i.pinimg.com/736x/f6/4f/b0/f64fb02a8b62b8fa8c4710147086b598.jpg",
    items: [
      { name: "Ceramic Tiles", img: "./products/tiles/ceramic-tiles.png" },
      { name: "Porcelain Tiles", img: "./products/tiles/porcelain-tiles.png" },
      { name: "Natural Marble", img: "./products/tiles/natural-marble.png" },
      { name: "Granite", img: "./products/tiles/granite.png" },
      { name: "Composite Stone", img: "./products/tiles/composite-stone.png" },
    ],
  },
  {
    id: "sanitary",
    name: "Sanitary",
    img: "https://i.pinimg.com/1200x/25/e0/77/25e077c085db4c2f27af2715d421e5a0.jpg",
    items: [
      { name: "Toilets Seats", img: "./products/sanitary/toilet-seat.png" },
      { name: "Wash Basins", img: "./products/sanitary/wash-basin.png" },
      { name: "Urinals", img: "./products/sanitary/urinals.png" },
      { name: "Bidets", img: "./products/sanitary/bidets.png" },
      { name: "Bathtub", img: "./products/sanitary/bathtub.png" },
      { name: "Showers", img: "./products/sanitary/shower.png" },
      { name: "Sinks", img: "./products/sanitary/sinks.png" },
    ],
  },
  {
    id: "cp",
    name: "Chrome Plated (CP)",
    img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1200",
    items: [
      { name: "Faucets & Mixers", img: "./products/cp/faucets-mixer.png" },
      { name: "Shower Heads", img: "./products/cp/sower-head.png" },
      { name: "Taps", img: "./products/cp/taps.png" },
      {
        name: "Bathroom and Kitchen Accessories",
        img: "./products/cp/bathroom-kitchen.png",
      },
      { name: "Fixtures", img: "./products/cp/fixtures.png" },
    ],
  },
  {
    id: "glass-acrylic",
    name: "Glass, Acrylic Sheet, ACP Sheets",
    img: "https://i.pinimg.com/736x/79/db/30/79db30d064ca2a15ff86ca930e23dc1a.jpg",
    items: [
      { name: "Toughened Glass", img: "./products/glass/toughened-glass.png" },
      {
        name: "Soda Lime Float Glass",
        img: "./products/glass/soda-lime-float-glass.png",
      },
      { name: "Laminated Glass", img: "./products/glass/laminated-glass.png" },
      {
        name: "Borosilicate Heat Resistant Glass",
        img: "./products/glass/borosilicate-heat-resistant-glass.png",
      },
      {
        name: "Frosted / Obscured Privacy Glass",
        img: "./products/glass/frosted-privacy-glass.png",
      },
      {
        name: "Mirror & Tinted Glass",
        img: "./products/glass/mirror-tinted-glass.png",
      },
      {
        name: "Acrylic Coloured Sheets",
        img: "./products/glass/acrylic-colored-sheets.png",
      },
      {
        name: "ACP Coloured Sheets",
        img: "./products/glass/acp-colored-sheets.png",
      },
      {
        name: "Exterior Wall Cladding",
        img: "./products/glass/exterior-wall-cladding.png",
      },
    ],
  },
  {
    id: "boards",
    name: "Boards & Signage",
    img: "https://i.pinimg.com/736x/2a/3a/cb/2a3acbb410d62c49a65e287b88d2f52a.jpg",
    items: [
      {
        name: "Marble Boards",
        img: "./products/boards-sinage/marble-board.png",
      },
      { name: "Flex Boards", img: "./products/boards-sinage/flex-board.png" },
      { name: "LED Boards", img: "./products/boards-sinage/led-board.png" },
      { name: "Vinyl Boards", img: "./products/boards-sinage/vinyl-board.png" },
      { name: "Neon Lights", img: "./products/boards-sinage/neon-light.png" },
      { name: "CNC Cutting", img: "./products/boards-sinage/cnc-cutting.png" },
    ],
  },
  {
    id: "precast-cement",
    name: "Precast Cement Products",
    img: "https://i.pinimg.com/1200x/44/dd/04/44dd04a53e2da2cf7255374e09ed2799.jpg",
    items: [
      { name: "Block Bricks", img: "./products/tiles/block-bricks.png" },
      { name: "Interlocking", img: "./products/tiles/interlocking.png" },
      { name: "Boundaries", img: "./products/tiles/boundaries.png" },
      { name: "Cement Tiles", img: "./products/tiles/cement-tiles.png" },
      { name: "Cement Pipe", img: "./products/tiles/cement-pipe.png" },
      { name: "GRC Works", img: "./products/tiles/grc-works.png" },
      { name: "FRP Works", img: "./products/tiles/erp-works.png" },
    ],
  },

  {
    id: "power",
    name: "Power Works",
    img: "https://i.pinimg.com/736x/29/81/de/2981def3fa73885e50af75341419b3de.jpg",
    items: [
      {
        name: "Solar Panels DCR & Non DCR",
        img: "./products/electricals/solar-panel.png",
      },
      { name: "Inverter", img: "./products/electricals/inverter.png" },
      {
        name: "Lithium Battery & Lead Acid Battery",
        img: "./products/electricals/lead-acid-battery.png",
      },
      { name: "Generator", img: "./products/electricals/generator.png" },
    ],
  },
  {
    id: "steel-fabrication",
    name: "Iron, Steel & Fabrication Works",
    img: "https://i.pinimg.com/736x/fb/1a/09/fb1a091483231b88caf1176cd4b60eff.jpg",
    items: [
      {
        name: "Pipes",
        img: "./products/steels/pipes.png",
      },
      { name: "Rods", img: "./products/steels/rods.png" },
      { name: "Angles", img: "./products/steels/angles.png" },
      {
        name: "Steel Bars",
        img: "./products/steels/steel-bars.png",
      },
      {
        name: "Profile Sheets",
        img: "./products/steels/profile-sheet.png",
      },
      { name: "I Beam", img: "./products/steels/ibeams.png" },
    ],
  },
  {
    id: "doors-windows",
    name: "Doors & Windows",
    img: "https://i.pinimg.com/736x/9e/30/59/9e3059fd9e371506678e5e31c2e66aeb.jpg",
    items: [
      {
        name: "Wooden Doors and Windows",
        img: "./products/doors-windows/wooden-doors.png",
      },
      {
        name: "Plywood Doors and Windows",
        img: "./products/doors-windows/plywood-doors.png",
      },
      {
        name: "UPVC Doors and Windows",
        img: "./products/doors-windows/upvc-door.png",
      },
      {
        name: "Aluminium Doors and Windows",
        img: "./products/doors-windows/aluminium-doors.png",
      },
      {
        name: "Iron Doors and Windows",
        img: "./products/doors-windows/iron-doors.png",
      },
      {
        name: "Steel Doors and Windows",
        img: "./products/doors-windows/steel doors.png",
      },
    ],
  },
  {
    id: "security-alarms",
    name: "Security & Alarms",
    img: "https://i.pinimg.com/736x/cd/2e/24/cd2e24d6a13353e80d8776dd3ef8800f.jpg",
    items: [
      { name: "CCTV Cameras", img: "./products/security/cctv.png" },
      { name: "Intercom", img: "./products/security/intercom.png" },
      { name: "Smart Locks", img: "./products/security/smart-locks.png" },
      {
        name: "Automated Doors",
        img: "./products/security/automated-doors.png",
      },
      {
        name: "Security Sensors and Alarms",
        img: "./products/security/security-sensor.png",
      },
      {
        name: "Fire Protection Systems",
        img: "https://i.pinimg.com/1200x/68/57/b2/6857b2ee364df68bd6a26cbbee51e5f1.jpg",
      },
      {
        name: "Security Guards Services",
        img: "./products/security/security-guard.png",
      },
    ],
  },
];

export default function Catalog() {
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const activeCategory = useMemo(
    () => catalogData.find((c) => c.id === selectedCategoryId) || null,
    [selectedCategoryId],
  );

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const q = searchQuery.toLowerCase();
    return catalogData.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.items.some((i) => i.name.toLowerCase().includes(q)),
    );
  }, [searchQuery]);

  const displayList = searchResults || catalogData;

  return (
    <div className="bg-background text-on-surface font-body min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-28 pb-24">
        {/* Page Header */}
        <div className="text-center px-6 mb-10">
          <span className="font-label uppercase tracking-[0.3em] text-secondary text-xs mb-3 block">
            Comprehensive Directory
          </span>
          <h1 className="text-3xl md:text-5xl font-headline font-bold text-primary tracking-tighter mb-6">
            Grodencia Catalog
          </h1>
          <div className="relative max-w-lg mx-auto">
            <input
              type="text"
              placeholder="Search products or categories..."
              className="w-full bg-surface-container border border-outline-variant/30 rounded-full px-5 py-3.5 pl-12 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/40 transition-all"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSelectedCategoryId(null);
              }}
            />
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl">
              search
            </span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            )}
          </div>
        </div>

        {/* Detail view */}
        {activeCategory && !searchQuery && (
          <div className="max-w-7xl mx-auto px-4 md:px-8 animate-fade-in">
            <button
              onClick={() => setSelectedCategoryId(null)}
              className="flex items-center gap-2 text-secondary font-label uppercase tracking-widest text-xs mb-6 hover:gap-3 transition-all"
            >
              <span className="material-symbols-outlined text-base">
                arrow_back
              </span>{" "}
              All Categories
            </button>
            <div
              className="relative w-full rounded-2xl overflow-hidden mb-8 shadow-2xl"
              style={{ height: "clamp(220px, 40vw, 420px)" }}
            >
              <img
                src={activeCategory.img}
                alt={activeCategory.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#00020d]/90 via-[#00020d]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 md:p-10">
                <span className="font-label uppercase tracking-[0.3em] text-secondary text-xs mb-2 block">
                  Category
                </span>
                <h2 className="text-2xl md:text-4xl font-headline font-bold text-white">
                  {activeCategory.name}
                </h2>
              </div>
              <span className="absolute top-4 right-4 bg-black/40 backdrop-blur-md text-white/80 px-3 py-1 rounded-full text-xs font-label uppercase tracking-widest border border-white/10">
                {activeCategory.items.length} Products
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {activeCategory.items.map((item, i) => (
                <div
                  key={i}
                  className="group relative overflow-hidden shadow-md cursor-default"
                  style={{ aspectRatio: "4/3" }}
                >
                  <img
                    src={item.img || activeCategory.img}
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00020d]/90 via-[#00020d]/30 to-transparent" />
                  {/* Corner brackets */}
                  <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-secondary/0 group-hover:border-secondary/80 transition-all duration-500" />
                  <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-secondary/0 group-hover:border-secondary/80 transition-all duration-500" />
                  <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-secondary/0 group-hover:border-secondary/80 transition-all duration-500" />
                  <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-secondary/0 group-hover:border-secondary/80 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-full p-3">
                    <div className="w-4 h-px bg-secondary mb-1.5 transition-all duration-500 group-hover:w-8" />
                    <p className="text-white font-label text-xs md:text-sm leading-tight">
                      {item.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Category grid */}
        {!activeCategory && (
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            {searchQuery && searchResults && (
              <p className="text-on-surface-variant text-sm mb-6 font-label">
                {searchResults.length} result
                {searchResults.length !== 1 ? "s" : ""} for "
                <span className="text-secondary">{searchQuery}</span>"
              </p>
            )}
            {searchResults && searchResults.length === 0 ? (
              <div className="text-center py-24">
                <span className="material-symbols-outlined text-5xl text-outline-variant opacity-40 mb-4 block">
                  search_off
                </span>
                <p className="text-on-surface-variant">
                  No categories matched your search.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5">
                {displayList.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => {
                      setSelectedCategoryId(category.id);
                      setSearchQuery("");
                    }}
                    className="group relative rounded-none overflow-hidden shadow-lg text-left focus:outline-none"
                    style={{ aspectRatio: "3/4" }}
                  >
                    {/* Image */}
                    <img
                      src={category.img}
                      alt={category.name}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Base gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#00020d] via-[#00020d]/50 to-transparent" />

                    {/* Gold top border on hover */}
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-secondary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                    {/* Corner brackets */}
                    <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-secondary/0 group-hover:border-secondary/70 transition-all duration-500" />
                    <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-secondary/0 group-hover:border-secondary/70 transition-all duration-500" />
                    <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-secondary/0 group-hover:border-secondary/70 transition-all duration-500" />
                    <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-secondary/0 group-hover:border-secondary/70 transition-all duration-500" />

                    {/* Item count badge */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="font-label text-[9px] uppercase tracking-widest text-secondary/80 bg-black/40 backdrop-blur-sm px-2 py-1 border border-secondary/20">
                        {category.items.length} items
                      </span>
                    </div>

                    {/* Text content */}
                    <div className="absolute bottom-0 left-0 w-full p-4 transition-transform duration-500 group-hover:-translate-y-1">
                      <div className="w-6 h-px bg-secondary mb-2 transition-all duration-500 group-hover:w-10" />
                      <p className="text-white font-headline font-semibold text-sm md:text-base leading-tight mb-1">
                        {category.name}
                      </p>
                      <p className="text-white/40 font-label text-[9px] uppercase tracking-[0.2em] group-hover:text-secondary/70 transition-colors duration-300">
                        Explore Collection
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .animate-fade-in { animation: fadeIn 0.35s ease-out forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
      `,
        }}
      />

      <Footer />
    </div>
  );
}
