import { Link } from "react-router-dom";
export default function Logo() {
  return (
    <Link to="/#home" className="flex items-center shrink-0" aria-label="DCH — David Career Hub, home">
      <div className="flex items-center justify-center rounded-lg bg-white px-2 py-1">
        <img
          src="images/dch-logo.png"
          alt="DCH — David Career Hub"
          className="h-11 w-auto object-contain sm:h-14"
        />
      </div>
    </Link>
  );
}
