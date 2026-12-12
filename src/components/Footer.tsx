import { FaInstagram } from "react-icons/fa";
export default function Footer(){
    return(
        <div className="h-20 w-full border-t flex items-center justify-between px-6 sm:px-10 lg:pl-[18.75vw] lg:pr-[7.5vw] border-white/10 bg-[#151515] text-white">
            <p className="font-['Montserrat',sans-serif] text-white/30 text-sm">
                ©2026 - FEATHER RIVER DISTANCE
            </p>
            <InstagramButton />
        </div>
    )
}
function InstagramButton() {
    return (
        <a
            href="https://www.instagram.com/featherriverdistance/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Feather River Distance on Instagram"
            className="flex shrink-0 h-10 w-10 items-center justify-center bg-white/5 rounded-md text-white/30 transition-colors hover:text-pink-500 hover:bg-white/0"
        >
            <FaInstagram className="h-6 w-6" />
        </a>
    );
}