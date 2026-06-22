

import { DarkThemeToggle, Navbar, NavbarBrand, NavbarCollapse, NavbarToggle } from "flowbite-react";
import { Link } from "react-router";

const Header = () => {
    const MEMU_LIST = [
        {
            name: "Home",
            url: "/",
        },
        {
            name: "About",
            url: "/about-us",
        },
        {
            name: "Contact",
            url: "/contact-us",
        },
    ];
    return (
        <>


            <Navbar fluid rounded className="top-0 sticky rounded-none z-40 border-b border-b-gray-300 dark:border-b-gray-500">
                <NavbarBrand as={Link} href="/">
                    <img src={import.meta.env.VITE_APP_LOGO} className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
                    <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white uppercase">
                        {import.meta.env.VITE_APP_NAME}
                    </span>
                </NavbarBrand>
                <div className="flex items-center gap-4">
                <DarkThemeToggle className="p-0 cursor-pointer block md:hidden" role="button" />
                <NavbarToggle />
                </div>
                <NavbarCollapse>
                    {MEMU_LIST.map((memu, index) => (
                        <Link key={index} to={memu.url} className="text-gray-900 dark:text-white">
                            {memu.name}
                        </Link>
                    ))}
                    <DarkThemeToggle className="p-0 cursor-pointer hidden md:block" role="button" />
                </NavbarCollapse>
            </Navbar>

        </>
    );
}

export default Header;