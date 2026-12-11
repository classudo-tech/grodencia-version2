import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Portfolio() {
    return (
        <div className="bg-background font-body text-on-background selection:bg-secondary-fixed selection:text-on-secondary-fixed">
            <Header />
            <main className="pt-32 pb-24">
                {/* Hero Section */}
                <header className="px-12 mb-20 max-w-[1920px] mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                        <div className="max-w-3xl">
                            <span className="font-label text-secondary tracking-[0.3em] uppercase text-xs mb-4 block">Portfolio</span>
                            <h1 className="font-headline text-5xl md:text-7xl font-light text-primary-container leading-tight tracking-tight">
                                Iconic <span className="italic">Landmarks</span> & Sovereign Spaces
                            </h1>
                        </div>
                        <div className="md:text-right">
                            <p className="font-body text-on-surface-variant max-w-xs ml-auto leading-relaxed">
                                A curated exhibition of architectural mastery and elite interior craftsmanship designed for the world's most discerning owners.
                            </p>
                        </div>
                    </div>
                </header>

                {/* Filter System */}
                <section className="px-12 mb-16 max-w-[1920px] mx-auto">
                    <div className="flex items-center gap-8 overflow-x-auto pb-4 scrollbar-hide">
                        <button className="font-label text-xs tracking-widest uppercase pb-2 border-b-2 border-secondary text-primary-container font-bold">All Collections</button>
                        <button className="font-label text-xs tracking-widest uppercase pb-2 border-b-2 border-transparent text-on-surface-variant hover:text-secondary transition-colors">Modern Villas</button>
                        <button className="font-label text-xs tracking-widest uppercase pb-2 border-b-2 border-transparent text-on-surface-variant hover:text-secondary transition-colors">Royal Interiors</button>
                        <button className="font-label text-xs tracking-widest uppercase pb-2 border-b-2 border-transparent text-on-surface-variant hover:text-secondary transition-colors">Commercial Empires</button>
                    </div>
                </section>

                {/* Masonry Portfolio Gallery */}
                <section className="px-12 max-w-[1920px] mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[300px]">
                        {/* Project 1 */}
                        <div className="md:col-span-8 md:row-span-2 group relative overflow-hidden rounded-xl bg-surface-container shadow-[0_20px_40px_rgba(13,27,61,0.03)] project-card">
                            <img alt="The Obsidian Villa" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOpp9cS6ZWaM3o_wIhnCQq7dkOqEl8A90fKOqnLHP8MSF0PkLHizEMdp0G01KsoFNH64HBog_lff9fiMfKEG-yMY-5wovCSekeK9td2R5BIQnrVqkqwhfRG0j8M7gvEb72IANnWaZE9oCP8AIRQccV-13O1sgRk9eOG9gUk13J8TDs5dAbsOgwn7Yix3RP7phBeppZwvPTsinwGLAJDW_A9j_aj1Q11hzca8vxwcmH80CSV8qQw4o_hp4eZB5_vgaZNH8B4N_2UXkC"/>
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-container/90 via-transparent to-transparent opacity-60"></div>
                            <div className="absolute bottom-0 left-0 w-full p-10 project-overlay transition-all duration-500 transform translate-y-4 md:opacity-0 group-hover:opacity-100 group-hover:translate-y-0">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <span className="font-label text-[10px] tracking-[0.4em] uppercase text-secondary mb-2 block">Modern Villa</span>
                                        <h3 className="font-headline text-3xl text-surface mb-3">The Obsidian Sanctuary</h3>
                                        <div className="flex items-center gap-2 text-surface-container-highest text-sm mb-4">
                                            <span className="material-symbols-outlined text-xs">location_on</span>
                                            <span className="font-label">Gomtinagar, Lucknow</span>
                                        </div>
                                        <p className="text-surface-container-highest/80 text-sm max-w-md leading-relaxed">
                                            A modern luxury villa in the heart of Lucknow, featuring premium Italian marble flooring, smart home automation, and a rooftop infinity pool.
                                        </p>
                                    </div>
                                    <button className="w-12 h-12 rounded-full border border-secondary/30 flex items-center justify-center text-secondary hover:bg-secondary hover:text-on-secondary transition-all">
                                        <span className="material-symbols-outlined">arrow_outward</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Project 2 */}
                        <div className="md:col-span-4 md:row-span-3 group relative overflow-hidden rounded-xl bg-surface-container project-card">
                            <img alt="Royal Drawing Room" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuC3eSi0oanF57Q4P7DPoY7Q2jjaixYR8Z6WHast8AlnLs2tVV-FaehlDttF5om7_qNj_H1aDJKqWct9N-5fZchQGNFjbXMVGAXWDOd-7VlgJDcPKHmdBWEahSiLdsL7EARfF5eftsDhj4O9YfbkXdFxgke_pJiYnRq2zF_YJikIrEg3LK2Q44Lnl376hnpYMBulpUuA4wF4c9w0BHqlKOLnfmr3G_E7Ff-93_wJitD3GAh5NuUAinkyZUCxMzvdMek9PvBHCS0i5B"/>
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-container/80 via-transparent to-transparent"></div>
                            <div className="absolute bottom-0 left-0 w-full p-8 project-overlay transition-all duration-500 transform translate-y-4 md:opacity-0 group-hover:opacity-100 group-hover:translate-y-0">
                                <span className="font-label text-[10px] tracking-[0.4em] uppercase text-secondary mb-2 block">Royal Interior</span>
                                <h3 className="font-headline text-2xl text-surface mb-3">Versailles Redefined</h3>
                                <div className="flex items-center gap-2 text-surface-container-highest text-sm mb-4">
                                    <span className="material-symbols-outlined text-xs">location_on</span>
                                <span className="font-label">Hazratganj, Lucknow</span>
                                </div>
                                <p className="text-surface-container-highest/80 text-xs leading-relaxed mb-6">
                                    A heritage bungalow in Hazratganj transformed with bespoke teak woodwork, hand-crafted jali screens, and premium Rajasthani stone inlays.
                                </p>
                                <button className="font-label text-[10px] tracking-widest uppercase text-secondary flex items-center gap-2">
                                    Explore Project <span className="material-symbols-outlined text-xs">east</span>
                                </button>
                            </div>
                        </div>

                        {/* Project 3 */}
                        <div className="md:col-span-4 md:row-span-2 group relative overflow-hidden rounded-xl bg-surface-container project-card">
                            <img alt="Glass Corporate Tower" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2gLXO46zZXeqrL9PrsXiho_ky4RQfhxoOVZ04Ic3Nqw4lMbYPodq_L_OP-zXEi84SK8f1dxSL3EQx29vmCrOKGghLP3vGfzs_GoGQ_zmFRCHvhjLmqb8MWqD-BQqxb4FN-ZMTfm5aZEv8rc5-BCBIHAO-CUIRopSnbouMj_2uljGL6vYKgzQArSwLnx5pwU6Wx9Rw3kJtIfpsJBjHaUC_xA5A1yppsVHq5zWrInWzvvS4jHkbBnd3mMH6NeBPj1DPcnhHmlWyWX40"/>
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-container/80 via-transparent to-transparent"></div>
                            <div className="absolute bottom-0 left-0 w-full p-8 project-overlay transition-all duration-500 transform translate-y-4 md:opacity-0 group-hover:opacity-100 group-hover:translate-y-0">
                                <span className="font-label text-[10px] tracking-[0.4em] uppercase text-secondary mb-2 block">Commercial Empire</span>
                                <h3 className="font-headline text-2xl text-surface mb-2">The Prism Tower</h3>
                                <div className="flex items-center gap-2 text-surface-container-highest text-sm">
                                    <span className="material-symbols-outlined text-xs">location_on</span>
                                    <span className="font-label">Connaught Place, New Delhi</span>
                                </div>
                            </div>
                        </div>

                        {/* Project 4 */}
                        <div className="md:col-span-4 md:row-span-2 group relative overflow-hidden rounded-xl bg-surface-container project-card">
                            <img alt="Modern Infinity Pool" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCShyOulOeG2TDn4_5hr7iIF1dBpPW1dUN890Pz4_R_DJNXFpMIxmqdGOb3WCjlcirAa2SyzbpPGMNz8-GLoedwn3D0Ej9rB3spuSNtV401I7LFST-tjEcWZtcgVVPdm86cuPF_Ee8EBcs4qURBn3dL3ULh3egKT57TVqh2AJkh0ab28dTo9YshbtX8wLRJkY7shsPChuWxo-Yz2b8K62XSDqSZlrKdsdDuILGw_v_LPtFA4CBKVYwUZZpPD_T6OoO226thMeRhL4Av"/>
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-container/80 via-transparent to-transparent"></div>
                            <div className="absolute bottom-0 left-0 w-full p-8 project-overlay transition-all duration-500 transform translate-y-4 md:opacity-0 group-hover:opacity-100 group-hover:translate-y-0">
                                <span className="font-label text-[10px] tracking-[0.4em] uppercase text-secondary mb-2 block">Modern Villa</span>
                                <h3 className="font-headline text-2xl text-surface mb-2">Azure Horizon</h3>
                                <div className="flex items-center gap-2 text-surface-container-highest text-sm">
                                    <span className="material-symbols-outlined text-xs">location_on</span>
                                    <span className="font-label">Banjara Hills, Hyderabad</span>
                                </div>
                            </div>
                        </div>

                        {/* Project 5 */}
                        <div className="md:col-span-8 md:row-span-2 group relative overflow-hidden rounded-xl bg-surface-container project-card">
                            <img alt="Luxury Lobby" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTLJjBtUF0qHpC2zsazuMrQ0a1sixVi0nOfD-rW_oP01-PItZ1VuT38mpTCXsLBfJjt8UWJsVyvex1YNCGQ7eA3LjDJq_oR1XTuYLq-WqnTZQfKhLMdcSSX3MC6cYU9dPDOrmZhU9xeYpgFJdI-dk1iJ555jNbcW7Vn4792N_e-T4fUMA6H_O0hUhlxSevsaf2_EB56OohBt-zZK9L3_M94UGxXXDrBxL_ngfsvrLepfGuxtEuSyWJvTV0KsVInGcSyfRzWequinws"/>
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-container/80 via-transparent to-transparent"></div>
                            <div className="absolute bottom-0 left-0 w-full p-10 project-overlay transition-all duration-500 transform translate-y-4 md:opacity-0 group-hover:opacity-100 group-hover:translate-y-0">
                                <div className="max-w-xl">
                                    <span className="font-label text-[10px] tracking-[0.4em] uppercase text-secondary mb-2 block">Commercial Empire</span>
                                    <h3 className="font-headline text-3xl text-surface mb-3">Lumina Headquarters</h3>
                                    <div className="flex items-center gap-2 text-surface-container-highest text-sm mb-4">
                                        <span className="material-symbols-outlined text-xs">location_on</span>
                                        <span className="font-label">BKC, Mumbai</span>
                                    </div>
                                    <p className="text-surface-container-highest/80 text-sm leading-relaxed">
                                        A premium corporate headquarters in BKC Mumbai featuring biophilic design, smart glass facades, and LEED-certified sustainable interiors.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Project 6 */}
                        <div className="md:col-span-4 md:row-span-1 group relative overflow-hidden rounded-xl bg-surface-container project-card">
                            <img alt="Luxury Bedroom" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSTaucsesPp38IZp2vIM_jdjnediSMcy9H4gpkeJufJPzHx90Ebv-oFrUUJcTveC4HGy1HmAw2pLAUG2Fi878Re487Nh4Z3SAdtDLRiMVO7eWRno91iN4rhoKkILIb3nmmleUh8tCpPhXaRNBNsu_DxWEawkNxoZCou7PJ8-CIeD5Xhp9nfde4raqM2Rr4dLx9fumMVAG2UJLlhVzsq1tQc8NcWLsGw6DZzvruv9M64nVP3iXEUqFyRl0dnJL9knMz1syVA5WyeJHD"/>
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-container/80 via-transparent to-transparent"></div>
                            <div className="absolute bottom-0 left-0 w-full p-6 project-overlay transition-all duration-500 transform translate-y-4 md:opacity-0 group-hover:opacity-100 group-hover:translate-y-0">
                                <h3 className="font-headline text-xl text-surface">The Ivory Suite</h3>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="mt-32 px-12 max-w-[1920px] mx-auto">
                    <div className="bg-primary-container rounded-2xl p-16 relative overflow-hidden flex flex-col items-center text-center">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-on-primary-container/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
                        <span className="font-label text-secondary tracking-[0.5em] uppercase text-xs mb-6 relative z-10">Inquire</span>
                        <h2 className="font-headline text-4xl md:text-5xl text-surface mb-8 max-w-2xl relative z-10">Start Your Legacy Journey With Us</h2>
                        <div className="flex flex-wrap justify-center gap-6 relative z-10">
                            <button className="bg-secondary text-on-secondary px-10 py-4 rounded-md font-label tracking-widest uppercase text-xs hover:shadow-[0_10px_20px_rgba(200,169,107,0.3)] transition-all">
                                Private Consultation
                            </button>
                            <button className="border border-secondary/50 text-secondary px-10 py-4 rounded-md font-label tracking-widest uppercase text-xs hover:bg-secondary/10 transition-all">
                                Download Brochure
                            </button>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
