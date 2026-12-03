import logo from "../assets/download.png";

export default function SiteLogo() {
  return (
    /* Logo container - keeps logo aligned and reusable across layouts */
    <div className="flex items-start">
      {/* Site/club logo */}
      <img
        src={logo}
        alt="Feather River Distance logo"
        className="h-14 w-auto sm:h-16 md:h-20"
      />
    </div>
  );
}
