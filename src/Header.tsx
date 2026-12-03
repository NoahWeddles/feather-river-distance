import { Link } from "react-router-dom";

export default function Header(){
    return(
        <div className="bg-black w-screen h-screen">
            <div className="w-165 h-20 bg-linear-to-r from-white/10 to-white/5 backdrop-blur-md backdrop-saturate-150 border border-white/5 shadow-lg flex gap-10 items-center justify-center">
                <HeaderButton displayText={"Home"} link={"/home"} />
                <HeaderButton displayText={"About"} link={"/home"} />
                <HeaderButton displayText={"Coaches"} link={"/home"} />
                <HeaderButton displayText={"Results"} link={"/home"} />
                <HeaderButton displayText={"Gallery"} link={"/home"} />
                <HeaderButton displayText={"Team Store"} link={"/home"} />
                <HeaderButton displayText={"Contact"} link={"/home"} />
            </div>
        </div>
    );
}

function HeaderButton({displayText, link} : {displayText: string, link: string}){
    return(
        <Link to={link} className="block text-md text-white">
            {displayText}
        </Link>
    );
}