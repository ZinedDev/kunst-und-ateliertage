import {NavLink} from "react-router";
import {Download} from "lucide-react";
import {navbarItems} from "../../data/NavData.ts";
import {flyerData} from "../../data/ProgramData.ts";
import {siteConfig} from "../../data/SiteConfig.ts";
import navbarLogo from "../../assets/images/logo-navbar.png";

const linkBase =
    "relative inline-flex h-10 items-center whitespace-nowrap px-1 text-base font-semibold transition-colors " +
    "after:absolute after:inset-x-1 after:bottom-1 after:h-[3px] after:rounded-full after:transition-transform after:origin-left";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-40 w-full border-b border-kai bg-white/90 backdrop-blur-md">
            <nav
                aria-label="Hauptnavigation"
                className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10"
            >
                <NavLink to="/" className="flex items-center gap-3 rounded-md" aria-label="Zur Startseite">
                    <img src={navbarLogo} alt="" width={46} height={48} className="h-10 w-auto"/>
                    <span className="hidden sm:block leading-tight">
                        <span className="block text-[15px] font-bold [font-variation-settings:'opsz'_24]">
                            Kunst- und Ateliertage
                        </span>
                        <span className="block text-sm text-tinte-leise">
                            {siteConfig.dateLabel}
                        </span>
                    </span>
                </NavLink>

                <div className="flex items-center gap-3 sm:gap-6">
                    {navbarItems.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({isActive}) =>
                                `${linkBase} ${isActive
                                    ? "text-tinte after:bg-elbinsel after:scale-x-100"
                                    : "text-tinte-leise hover:text-tinte after:bg-elbinsel after:scale-x-0 hover:after:scale-x-100"}`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                    <a
                        href={flyerData.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-elbinsel px-4 text-sm font-semibold text-tinte transition-colors hover:bg-[#ff8a26]"
                    >
                        <Download aria-hidden="true" className="h-4 w-4"/>
                        Flyer
                        <span className="sr-only">(PDF)</span>
                    </a>
                </div>
            </nav>
        </header>
    );
}
