import PageTransition from "../components/layout/PageTransitions.tsx";
import PauseNotice from "../components/sub/PauseNotice.tsx";
import {siteTitle} from "../data/SiteConfig.ts";
import {usePageMeta} from "../hooks/usePageMeta.ts";

export default function Home() {
    usePageMeta({path: "/"});

    return (
        <PageTransition centered>
            <section className="flex w-full max-w-3xl flex-col items-center pt-12 sm:pt-20 sm:pb-4">
                <h1 className="sr-only">{siteTitle}</h1>
                <PauseNotice/>
            </section>
        </PageTransition>
    );
}
