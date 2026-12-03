import { Link } from "react-router-dom";

export default function Header() {
    return (
        <div className="z-199 absolute top-3 left-3 right-3 md:left-auto md:right-5 md:top-5 md:w-2/3 lg:w-1/2 xl:w-9/24 h-12 md:h-18 flex items-center overflow-x-auto font-['Bebas_Neue',sans-serif]">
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