/* This example requires Tailwind CSS v2.0+ */
import React, {Fragment, useState, useEffect} from "react"
import {Link} from "gatsby"
import {Popover, Transition} from "@headlessui/react"
import {IoSearchSharp} from "react-icons/io5"
import {HiGlobeAlt} from "react-icons/hi"
import {ChevronDownIcon} from "@heroicons/react/solid"
import {ImSearch} from "react-icons/im";
import {
    ChartBarIcon,
    CheckCircleIcon,
    XIcon,
    CursorClickIcon,
    MenuAlt2Icon,
    PhoneIcon,
    PlayIcon,
    ShieldCheckIcon,
    ViewGridIcon,
} from "@heroicons/react/outline"
import Logo from "./../images/VIEBEG LOGO.png"
import "./header.css"

const navigation = {
    philosophy: [
        {name: "Business model", href: "business-model"},
        {name: "AI", href: "ai"},
        {name: "Purpose", href: "purpose"},
        {name: "CSR", href: "socially-responsible-company"},
    ],
    services: [
        {name: "Establish clinics", href: "/services"},
        {name: "Maintain clinics", href: "https://client.vieprocure.com"},
    ],
    about: [
        {name: "Story", href: "story"},
        {name: "Team", href: "team"},
        {name: "Investors", href: "investors"},
        {name: "Media", href: "media"},
    ],
    company: [
        {name: "Store", href: "https://client.vieprocure.com"},
        {name: "Contact", href: "/contact"},
    ],
    social: [
        {
            name: "Facebook",
            href: "#",
            icon: props => (
                <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
                    <path
                        fillRule="evenodd"
                        d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                        clipRule="evenodd"
                    />
                </svg>
            ),
        },
        {
            name: "Instagram",
            href: "#",
            icon: props => (
                <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
                    <path
                        fillRule="evenodd"
                        d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                        clipRule="evenodd"
                    />
                </svg>
            ),
        },
        {
            name: "Twitter",
            href: "#",
            icon: props => (
                <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
                    <path
                        d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                </svg>
            ),
        },
        {
            name: "Twitter",
            href: "#",
            icon: props => (
                <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
                    <path
                        d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
                </svg>
            ),
        },
    ],
}
const callsToAction = [
    {name: "Watch Demo", href: "#", icon: PlayIcon},
    {name: "View All Products", href: "#", icon: CheckCircleIcon},
    {name: "Contact Sales", href: "#", icon: PhoneIcon},
]

function classNames(...classes) {
    return classes.filter(Boolean).join(" ")
}

export default function Header() {
    const [searchQuery, setSearchQuery] = useState("")
    const [scrollNav, setScrollNav] = useState(false);

    const changeNav = () => {
        if (window.scrollY >= 50) {
            setScrollNav(true);
        } else {
            setScrollNav(false);
        }
    }
    useEffect(() => {
        window.addEventListener('scroll', changeNav);
        return () => {
            window.removeEventListener("scroll", changeNav);
        };
    }, []);
    return (
        <header>
            <Popover className="relative bg-red">
                {({open}) => (
                    <>
                        <div
                            className="flex justify-between items-center max-w-7xl mx-auto px-4 py-3 sm:px-6 md:justify-start md:space-x-10 lg:px-8">
                            <div className="flex justify-start lg:w-0 lg:flex-1">
                                <Link to="/">
                                    <span className="sr-only">Viebeg</span>
                                    <img className="h-8 w-auto sm:h-10" src={Logo} alt=""/>
                                </Link>
                            </div>


                            <div className="block md:flex items-center content-center justify-between md:flex-1 lg:w-0">
                                <div className="block md:flex items-center justify-center md:flex-1 lg:w-0">
                                    <div className="hidden md:flex lg:w-0 lg:flex-1 items-center">
                                        <button
                                            type="button"
                                            className="py-2.5 px-5 text-sm font-medium text-white focus:outline-none bg-primary rounded-full border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700 mr-4"
                                        >
                                            Shop now
                                        </button>
                                        <button
                                            type="button"
                                            className="py-2.5 px-5 text-sm font-medium text-white focus:outline-none bg-secondary rounded-full border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700 mr-4"
                                        >
                                            Sell now
                                        </button>
                                        <div className="flex items-center justify-start lg:w-0 lg:flex-1 mr-5">
                                            <div className={'search'}>
                                                <input type="text" className="search__input" aria-label="search"
                                                       placeholder="enter your search"/>
                                                <button className="search__submit" aria-label="submit search">
                                                    <ImSearch size={16}/>
                                                </button>
                                            </div>

                                            {/*<div className="search">*/}
                                            {/*    <input type="text" className="search__input" aria-label="search"*/}
                                            {/*           placeholder="enter your search"/>*/}
                                            {/*    <button className="search__submit" aria-label="submit search">*/}
                                            {/*        <ImSearch size={16}/>*/}
                                            {/*    </button>*/}
                                            {/*</div>*/}
                                        </div>
                                    </div>

                                </div>

                                <Popover.Button
                                    className={classNames(
                                        open ? "text-primary" : "text-primary",
                                        "group bg-white rounded-md inline-flex items-center text-base font-medium hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    )}
                                >
                  <span>
                    {open ? (
                        <XIcon className="block h-7 w-7" aria-hidden="true"/>
                    ) : (
                        <MenuAlt2Icon
                            className="block h-8 w-8"
                            aria-hidden="true"
                        />
                    )}
                  </span>
                                </Popover.Button>
                            </div>
                        </div>

                        <Transition
                            show={open}
                            as={Fragment}
                            enter="transition ease-out duration-200"
                            enterFrom="opacity-0 -translate-y-1"
                            enterTo="opacity-100 translate-y-0"
                            leave="transition ease-in duration-150"
                            leaveFrom="opacity-100 translate-y-0"
                            leaveTo="opacity-0 -translate-y-1"
                        >
                            <Popover.Panel
                                static
                                className="absolute z-10 inset-x-0 transform shadow-lg"
                            >
                                <div className="bg-white">
                                    <div className="max-w-7xl mx-auto space-y-6 px-4 py-12 sm:px-6 lg:px-8">
                                        <div className="grid grid-cols-2 gap-8 xl:col-span-2">
                                            <div className="md:grid md:grid-cols-2 md:gap-8">
                                                <div>
                                                    <h3 className="text-sm font-semibold text-gray-700 tracking-wider uppercase">
                                                        Philosophy
                                                    </h3>
                                                    <ul className="mt-8 space-y-4">
                                                        {navigation.philosophy.map(item => (
                                                            <li key={item.name}>
                                                                <Link
                                                                    to={`/philosophy/${item.href}`}
                                                                    className="text-base text-gray-500 hover:text-gray-900"
                                                                >
                                                                    {item.name}
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                                <div className="mt-12 md:mt-0">
                                                    <h3 className="text-sm font-semibold text-gray-700 tracking-wider uppercase">
                                                        Services
                                                    </h3>
                                                    <ul className="mt-8 space-y-4">
                                                        {navigation.services.map(item => (
                                                            <li key={item.name}>
                                                                <Link
                                                                    to={item.href}
                                                                    className="text-base text-gray-500 hover:text-gray-900"
                                                                >
                                                                    {item.name}
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                            <div className="md:grid md:grid-cols-2 md:gap-8">
                                                <div>
                                                    <h3 className="text-sm font-semibold text-gray-700 tracking-wider uppercase">
                                                        About
                                                    </h3>
                                                    <ul className="mt-8 space-y-4">
                                                        {navigation.about.map(item => (
                                                            <li key={item.name}>
                                                                <Link
                                                                    to={`/about/${item.href}`}
                                                                    className="text-base text-gray-500 hover:text-gray-900"
                                                                >
                                                                    {item.name}
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                                <div className="mt-12 md:mt-0">
                                                    <h3 className="text-sm font-semibold text-gray-700 tracking-wider uppercase">
                                                        Company
                                                    </h3>
                                                    <ul className="mt-8 space-y-4">
                                                        {navigation.company.map(item => (
                                                            <li key={item.name}>
                                                                <Link
                                                                    to={item.href}
                                                                    className="text-base text-gray-500 hover:text-gray-900"
                                                                >
                                                                    {item.name}
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gray-50">
                                    <div
                                        className="max-w-7xl mx-auto space-y-6 px-4 py-5 sm:flex sm:space-y-0 sm:space-x-10 sm:px-6 lg:px-8">
                                        {callsToAction.map(item => (
                                            <div key={item.name} className="flow-root">
                                                <a
                                                    href={item.href}
                                                    className="-m-3 p-3 flex items-center rounded-md text-base font-medium text-gray-900 hover:bg-gray-100 transition ease-in-out duration-150"
                                                >
                                                    <item.icon
                                                        className="flex-shrink-0 h-6 w-6 text-gray-400"
                                                        aria-hidden="true"
                                                    />
                                                    <span className="ml-3">{item.name}</span>
                                                </a>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </Popover.Panel>
                        </Transition>
                    </>
                )}
            </Popover>
        </header>
    )
}
