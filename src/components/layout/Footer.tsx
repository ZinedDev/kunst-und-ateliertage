import {NavLink} from "react-router";
import {legalItems} from "../../data/NavData.ts";
import {getMoinEmail, getMoinMailto} from "../../utils/email.ts";
import {FacebookIcon, InstagramIcon} from "../sub/icons/SocialIconGlyphs.tsx";

const socialLinks = [
    {label: "Instagram", href: "https://www.instagram.com/kunst_und_ateliertage/", icon: InstagramIcon},
    {label: "Facebook", href: "https://www.facebook.com/kunstundateliertage/", icon: FacebookIcon},
];

export default function Footer() {
    return (
        <footer className="mt-16 border-t border-kai bg-stone-50">
            <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-10">
                <div>
                    <p className="font-bold">Elbinsel Kunst- und Ateliertage</p>
                    <p className="mt-1 max-w-sm text-sm leading-6 text-tinte-leise md:max-w-none">
                        Ehrenamtlich organisiert von der <span className="whitespace-nowrap">PR-AG</span> des Atelierhaus&nbsp;23,{" "}
                        <br className="hidden md:inline"/>
                        Am Veringhof 23a, 21107 Hamburg.
                    </p>
                </div>

                <div>
                    <p className="text-sm text-tinte-leise">Kontakt</p>
                    <a
                        href={getMoinMailto()}
                        className="mt-1 inline-block font-semibold text-elbe underline decoration-kai decoration-2 underline-offset-4 hover:decoration-elbe"
                    >
                        {getMoinEmail()}
                    </a>
                    <ul className="mt-3 flex gap-2">
                        {socialLinks.map(({label, href, icon: Icon}) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-kai text-tinte transition-colors hover:border-elbinsel hover:bg-elbinsel-soft"
                                >
                                    <Icon width={18} height={18}/>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <nav aria-label="Rechtliches">
                    <p className="text-sm text-tinte-leise">Rechtliches</p>
                    <ul className="mt-1 space-y-1">
                        {legalItems.map(item => (
                            <li key={item.path}>
                                <NavLink
                                    to={item.path}
                                    className={({isActive}) =>
                                        `font-semibold underline-offset-4 hover:underline ${isActive ? "text-elbinsel-text" : "text-tinte"}`
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </footer>
    );
}
