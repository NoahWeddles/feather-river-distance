import { Link } from "react-router-dom";

export default function Header(){
    return(
        <div className="w-100 h-30 bg-black">
            <HeaderButton displayText={"Home"} link={"/home"}/>
            <HeaderButton displayText={"About"} link={"/home"} />
            <HeaderButton displayText={"Coaches"} link={"/home"} />
            <HeaderButton displayText={"Results"} link={"/home"} />
            <HeaderButton displayText={"Gallery"} link={"/home"} />
            <HeaderButton displayText={"Team Store"} link={"/home"} />
            <HeaderButton displayText={"Contact"} link={"/home"} />
        </div>
    );
}

function HeaderButton({displayText, link} : {displayText: string, link: string}){
    return(
        <Link to={link} className="block text-xl text-white">
            {displayText}
        </Link>
    );
}