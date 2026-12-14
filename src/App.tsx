import {Route, Routes, useLocation, Navigate} from "react-router";
import {AnimatePresence} from "motion/react";
import {useEffect} from "react";

import AppLayout from "./components/layout/AppLayout";
import Home from "./pages/Home.tsx";
import Impressum from "./pages/Impressum.tsx";
import ProgramPage from "./pages/ProgramPage.tsx";
import Datenschutz from "./pages/Datenschutz.tsx";

export default function App() {
    const location = useLocation();
    const routeTransitionKey = location.pathname.replace(/\/+$/, "") || "/";

    // Beim Seitenwechsel oben anfangen
    useEffect(() => {
        window.scrollTo({top: 0});
    }, [location.pathname]);

    return (
        <AppLayout>
            <AnimatePresence mode="wait">
                <Routes location={location} key={routeTransitionKey}>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/programm" element={<ProgramPage/>}/>
                    <Route path="/impressum" element={<Impressum/>}/>
                    <Route path="/datenschutz" element={<Datenschutz/>}/>
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </AnimatePresence>
        </AppLayout>
    );
}
