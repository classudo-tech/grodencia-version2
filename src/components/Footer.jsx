import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="w-full relative overflow-hidden bg-[#050a17]">
            {/* Background ambient accents */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-container/20 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-[1920px] mx-auto px-8 md:px-16 pt-24 pb-12 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 pb-16 border-b border-white/10">
                    
                    {/* Brand Column */}
                    <div className="lg:col-span-4 lg:pr-12">
                        <div className="flex items-center gap-3 mb-8">
                            <img src="/grodencia_logo.JPG" alt="Grodencia" className="h-12 w-auto object-contain" />
                        </div>
                        <p className="text-[#fcf9f2]/60 font-body text-sm leading-relaxed mb-8 max-w-sm">
                            Designing an Era of Royalty
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#fcf9f2]/70 hover:bg-secondary hover:text-white transition-all duration-300">
                                <span className="material-symbols-outlined text-[18px]">share</span>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#fcf9f2]/70 hover:bg-secondary hover:text-white transition-all duration-300">
                                <span className="material-symbols-outlined text-[18px]">alternate_email</span>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links Column */}
                    <div className="lg:col-span-2">
                        <h3 className="font-label text-white uppercase tracking-[0.2em] text-xs mb-8">Directory</h3>
                        <ul className="flex flex-col gap-4 font-body text-sm text-[#fcf9f2]/60">
                            <li><Link to="/showcase" className="hover:text-secondary transition-colors">Material Index</Link></li>
                            <li><Link to="/services" className="hover:text-secondary transition-colors">Premium Services</Link></li>
                            <li><Link to="/portfolio" className="hover:text-secondary transition-colors">Our Portfolio</Link></li>
                            <li><Link to="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
                            <li><Link to="/catalog" className="hover:text-secondary transition-colors">Full Catalog</Link></li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div className="lg:col-span-3">
                        <h3 className="font-label text-white uppercase tracking-[0.2em] text-xs mb-8">Liaison</h3>
                        <ul className="flex flex-col gap-6 font-body text-sm text-[#fcf9f2]/60">
                            <li className="flex items-start gap-4">
                                <span className="material-symbols-outlined text-secondary text-[18px] opacity-80 mt-1">location_on</span>
                                <span>B4 Vardan Khand, Gomtinagar Extension,<br/>Sector-1, Lucknow,<br/>Uttar Pradesh - 226010</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-secondary text-[18px] opacity-80">call</span>
                                <a href="tel:+919120204999" className="hover:text-secondary transition-colors">+91 91202 04999</a>
                            </li>
                            <li className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-secondary text-[18px] opacity-80">mail</span>
                                <a href="mailto:grodencia@gmail.com" className="hover:text-secondary transition-colors">grodencia@gmail.com</a>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter Column */}
                    <div className="lg:col-span-3">
                        <h3 className="font-label text-white uppercase tracking-[0.2em] text-xs mb-8">The Registry</h3>
                        <p className="text-[#fcf9f2]/60 font-body text-sm leading-relaxed mb-6">
                            Subscribe to receive exclusive insights on ultra-luxury architectural trends.
                        </p>
                        <div className="relative group">
                            <input 
                                type="email" 
                                placeholder="Your email address" 
                                className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-secondary transition-colors"
                            />
                            <button className="absolute right-0 top-0 h-full px-4 text-secondary hover:text-white transition-colors">
                                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 font-['Manrope'] text-[10px] tracking-widest uppercase">
                    <div className="text-[#fcf9f2]/40">
                        © 2026 GRODENCIA. All Rights Reserved.
                    </div>
                    <div className="flex gap-8 text-[#fcf9f2]/40">
                        <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-secondary transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
