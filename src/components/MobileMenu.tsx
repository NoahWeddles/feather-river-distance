import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { navLinks } from "../lib/navLinks";
import CloseIcon from "./CloseIcon";
import SiteLogo from "./SiteLogo";

/* Must match the md: breakpoint, where the full header takes over */
const DESKTOP_QUERY = "(min-width: 48rem)";

/* Three-dash button for small screens that opens a full-screen navigation page */
export default function MobileMenu() {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const close = () => dialogRef.current?.close();

    /* Close if the screen grows past the mobile size, e.g. when a tablet is rotated */
    useEffect(() => {
        const query = window.matchMedia(DESKTOP_QUERY);
        query.addEventListener("change", close);
        return () => query.removeEventListener("change", close);
    }, []);

    return (
        <>
            <button
                type="button"
                onClick={() => dialogRef.current?.showModal()}
                aria-label="Open menu"
                aria-haspopup="dialog"
                className="flex h-12 w-12 flex-col items-center justify-center gap-2"
            >
                <span className="h-0.5 w-8 bg-white" />
                <span className="h-0.5 w-8 bg-white" />
                <span className="h-0.5 w-8 bg-white" />
            </button>

            <dialog
                ref={dialogRef}
                aria-label="Site menu"
                className="h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto overscroll-contain pointer-events-auto bg-[#151515] font-['Bebas_Neue',sans-serif] text-white backdrop:bg-[#151515] open:flex open:animate-[menu-fade_250ms_ease-out] motion-reduce:open:animate-none"
            >
                {/* Logo and close button sit exactly where they do on the page behind */}
                <SiteLogo />
                <button
                    type="button"
                    onClick={close}
                    aria-label="Close menu"
                    className="fixed top-7 right-4 flex h-12 w-12 items-center justify-center sm:top-10 sm:right-8"
                >
                    <CloseIcon />
                </button>

                <nav className="mt-28 flex flex-1 flex-col px-6 pb-6 sm:mt-32 sm:px-10 short:grid short:grid-cols-2 short:gap-x-10">
                    {navLinks.map(({ displayText, link }) => (
                        <Link
                            key={displayText}
                            to={link}
                            onClick={close}
                            className="flex min-h-14 flex-1 short:min-h-12 short:text-4xl items-center border-t border-white/10 text-5xl leading-none tracking-[0.04em] transition-colors hover:text-blue-500 active:text-blue-500"
                        >
                            {displayText}
                        </Link>
                    ))}
                </nav>
            </dialog>
        </>
    );
}
