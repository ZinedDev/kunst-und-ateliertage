import type {ReactNode} from "react";
import Navbar from "./Navbar.tsx";
import Footer from "./Footer.tsx";

type AppLayoutProps = {
    children: ReactNode;
};

export default function AppLayout({children}: AppLayoutProps) {
    return (
        <div className="min-h-screen flex flex-col bg-white font-sans">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-tinte focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
            >
                Zum Inhalt springen
            </a>

            <Navbar/>

            <main
                id="main-content"
                tabIndex={-1}
                className="outline-none flex-1 w-full px-4 sm:px-6 lg:px-10 flex flex-col items-center"
            >
                {children}
            </main>

            <Footer/>
        </div>
    );
}
