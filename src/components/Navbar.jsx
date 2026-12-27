
import { useEffect, useState } from "react";

const NAV = ["Projects", "Skills", "Education", "Certifications", "Contact"];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    // Page konchem scroll ayyaka navbar ki glass background vastundi
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav
            className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between px-[6vw] transition-all duration-300 md:px-[5vw] ${
                scrolled
                    ? "border-b border-[#1c1d25] bg-bg/70 py-4 backdrop-blur-xl"
                    : "border-b border-transparent py-7"
            }`}
        >
            <div className="text-[22px] font-extrabold tracking-tight">
                PK<span className="text-sig">.</span>
            </div>

            <ul className="hidden gap-8 text-[15px] text-mute md:flex">
                {NAV.map((item) => (
                    <li key={item}>
                        <a
                            href={`#${item.toLowerCase()}`}
                            className="transition-colors hover:text-ink"
                        >
                            {item}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}