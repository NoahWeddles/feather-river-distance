import { Link } from "react-router-dom";
import useHideOnScroll from "../hooks/useHideOnScroll";

/* forceHidden hides the header regardless of scroll, e.g. while a side panel is open */
export default function Header({ forceHidden = false }: { forceHidden?: boolean }) {
    const hidden = useHideOnScroll() || forceHidden;

    return (
        <div
            className={`z-199 fixed top-3 left-3 right-3 md:left-auto md:right-5 md:top-5 md:w-2/3 lg:w-1/2 xl:w-9/24 h-12 md:h-18 flex items-center overflow-x-auto font-['Bebas_Neue',sans-serif] transition-all duration-300 ease-out motion-reduce:transition-none has-[:focus-visible]:translate-y-0 has-[:focus-visible]:opacity-100 ${hidden ? "-translate-y-full opacity-0 pointer-events-none" : "translate-y-0 opacity-100"
                }`}
        >
            <HeaderButton displayText={"Home"} link={"/"} />
            <DividerBar />
            <HeaderButton displayText={"About"} link={"/about"} />
            <HeaderButton displayText={"Coaches"} link={"/coaches"} />
            <HeaderButton displayText={"Results"} link={"/results"} />
            <HeaderButton displayText={"Gallery"} link={"/gallery"} />
            <HeaderButton displayText={"Schedule"} link={"/schedule"} />
            <HeaderButton displayText={"Contact"} link={"/"} />
        </div>
    );
}

function HeaderButton({ displayText, link }: { displayText: string, link: string }) {
    return (
        <Link to={link} className="group h-full w-full">
            <div className="flex items-center justify-center whitespace-nowrap text-xs sm:text-sm lg:text-base xl:text-2xl text-white h-full w-full">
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