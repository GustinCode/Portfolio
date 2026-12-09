import Link from "next/link"

const NavLink = ({ href, title, isActive = false, onClick }) => {
    const stateClasses = isActive
        ? "text-white"
        : "text-zinc-400 hover:text-white";

    return (
        <Link
            href={href}
            onClick={onClick}
            className={`relative block py-2 px-3 text-sm font-medium tracking-wide rounded-lg md:p-0 transition-colors duration-200 ${stateClasses}`}
        >
            {title}
            {isActive && (
                <span className="hidden md:block absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-primary" />
            )}
        </Link>
    );
};

export default NavLink;
