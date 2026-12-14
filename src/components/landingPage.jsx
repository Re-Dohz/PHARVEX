import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import About from './about';
import Contact from './contact';
import Home from './home';
import Services from './services';

function getDocumentTop(element) {
    let top = 0;
    let currentElement = element;

    while (currentElement) {
        top += currentElement.offsetTop;
        currentElement = currentElement.offsetParent;
    }

    return top;
}

export default function LandingPage() {
    const { hash, pathname } = useLocation();

    useEffect(() => {
        if (pathname !== '/') return;

        const frame = window.requestAnimationFrame(() => {
            const sectionId = hash.slice(1) || 'home';
            const section = document.getElementById(sectionId) ?? document.getElementById('home');
            if (!section) return;

            // Layout offsets avoid entrance transforms shifting the requested scroll margin.
            const scrollMargin = Number.parseFloat(window.getComputedStyle(section).scrollMarginTop) || 0;
            window.scrollTo({ top: getDocumentTop(section) - scrollMargin, behavior: 'auto' });
        });

        return () => window.cancelAnimationFrame(frame);
    }, [hash, pathname]);

    return (
        <>
            <Home embedded />
            <Services embedded />
            <About embedded />
            <Contact embedded />
        </>
    );
}
