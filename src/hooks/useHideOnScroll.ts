import { useEffect, useState } from "react";

/* Returns true while the user is scrolling down, false when scrolling up */
export default function useHideOnScroll(threshold = 8) {
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        /* Clamp so the bounce at the top or bottom on iOS isn't read as a scroll */
        const getY = () => {
            const maxY = document.documentElement.scrollHeight - window.innerHeight;
            return Math.min(Math.max(window.scrollY, 0), Math.max(maxY, 0));
        };

        let lastY = getY();

        const handleScroll = () => {
            const y = getY();

            /* Always show at the very top of the page */
            if (y <= threshold) {
                setHidden(false);
                lastY = y;
                return;
            }

            /* Ignore tiny movements to prevent flickering */
            if (Math.abs(y - lastY) < threshold) return;

            setHidden(y > lastY);
            lastY = y;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [threshold]);

    return hidden;
}