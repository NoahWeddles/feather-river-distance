import { Link } from "react-router-dom";
import useHideOnScroll from "../hooks/useHideOnScroll";
import { navLinks } from "../lib/navLinks";
import MobileMenu from "./MobileMenu";

/* forceHidden hides the header regardless of scroll, e.g. while a side panel is open */
export default function Header({ forceHidden = false }: { forceHidden?: boolean }) {
    const hidden = useHideOnScroll() || forceHidden;
    const visibility = `z-199 fixed transition-all duration-300 ease-out motion-reduce:transition-none has-[:focus-visible]:translate-y-0 has-[:focus-visible]:opacity-100 ${hidden ? "-translate-y-full opacity-0 pointer-events-none" : "translate-y-0 opacity-100"
        }`;
    const [home, ...otherLinks] = navLinks;

    return (
        <>
            {/* Full header. Every size is a multiple of --header-px (see index.css) so it scales as one piece */}
            <div
                className={`${visibility} right-[calc(20*var(--header-px))] top-[calc(20*var(--header-px))] w-[calc(720*var(--header-px))] h-[calc(72*var(--header-px))] hidden md:flex items-center overflow-x-auto font-['Bebas_Neue',sans-serif]`}
            >
                <HeaderButton {...home} />
                <DividerBar />
                {otherLinks.map((item) => (
                    <HeaderButton key={item.displayText} {...item} />
                ))}
            </div>

            {/* Phones get a menu button instead, centered on the logo */}
            <div className={`${visibility} top-7 right-4 sm:top-10 sm:right-8 md:hidden`}>
                <MobileMenu />
            </div>
        </>
    );
}

function HeaderButton({ displayText, link }: { displayText: string, link: string }) {
    return (
        <Link to={link} className="group h-full w-full">
            <div className="flex items-center justify-center whitespace-nowrap text-[calc(24*var(--header-px))] leading-[calc(32*var(--header-px))] text-white h-full w-full">
                <span className="relative">
                    {displayText}
                    <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-white transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </span>
            </div>
        </Link>
    );
}

function DividerBar(){
    return(
        <div className="h-10 w-1 bg-white"/>
    )
}