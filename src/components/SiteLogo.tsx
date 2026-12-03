import logo from "../assets/download.png";
import useHideOnScroll from "../hooks/useHideOnScroll";

export default function SiteLogo() {
    const hidden = useHideOnScroll();

    return (
        /* Logo container - keeps logo aligned and reusable across layouts */
        <div
            className={`flex items-start fixed transition-all duration-300 ease-out motion-reduce:transition-none ${hidden ? "-translate-y-full opacity-0 pointer-events-none" : "translate-y-0 opacity-100"
                }`}
        >
            {/* Site/club logo */}
            <img
                src={logo}
                alt="Feather River Distance logo"
                className="h-14 w-auto sm:h-16 md:h-20"
            />
        </div>
    );
}