import { Link } from "react-router-dom";

export default function Header() {
    return (
        <div className="z-199 absolute top-3 left-3 right-3 md:left-auto md:right-5 md:top-5 md:w-2/3 lg:w-1/2 xl:w-1/3 h-12 md:h-18 bg-linear-to-r from-white/10 rounded-xl to-white/5 backdrop-blur-md backdrop-saturate-150 border border-white/5 shadow-lg flex items-center overflow-x-auto">
            <HeaderButton displayText={"Home"} link={"/home"} />
            <HeaderButton displayText={"About"} link={"/home"} />
            <HeaderButton displayText={"Coaches"} link={"/home"} />
            <HeaderButton displayText={"Results"} link={"/home"} />
            <HeaderButton displayText={"Gallery"} link={"/home"} />
            <HeaderButton displayText={"Team Store"} link={"/home"} />
            <HeaderButton displayText={"Contact"} link={"/home"} />
        </div>
    );
}

function HeaderButton({ displayText, link }: { displayText: string, link: string }) {
    return (
        <Link to={link} className="h-full w-full">
            <div className="flex items-center justify-center whitespace-nowrap px-3 text-xs sm:text-sm lg:text-base xl:text-xl text-white h-full w-full transition-all hover:bg-white/15 active:bg-white/30">
                {displayText}
            </div>
        </Link>
    );
}