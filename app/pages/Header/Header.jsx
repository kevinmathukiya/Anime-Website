"use client";

import {useSelector, useDispatch} from 'react-redux';
import {toggleThemeAsync} from '@/app/Slice/darkLightTheme/thunk';
import {Moon, Sun, ChevronDown} from "lucide-react";
import styles from "./Header.module.css";
import Button from "@/app/components/Button/Button";

const Header = () => {
    const theme = useSelector((state) => state.darkLight.theme);
    const dispatch = useDispatch();


    const navItems = [
        {
            label: "General",
            submenu: ["Home", "Discover", "New Releases"],
        },
        {
            label: "Favorites",
            submenu: ["My List", "Watch Later", "History"],
        },
        {
            label: "Movies",
            submenu: ["Action", "Romance", "Comedy", "Horror", "Sci-Fi"],
        },
        {
            label: "Series",
            submenu: ["Ongoing", "Completed", "Dubbed", "Subbed"],
        },
        {
            label: "Popular",
            submenu: ["Trending Now", "Top Rated"],
        },
    ];


    return (

        <header className={`fixed top-0 w-full z-50 ${styles.headerContainer}`}>
            <div
                className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3 bg-white/10 dark:bg-gray-900/30 backdrop-blur-md border border-white/10 rounded-2xl mt-2 shadow-lg">

                {/* Left Logo */}
                <div className="flex items-center gap-2 cursor-pointer">
                    {/*<img src="/logo.svg" alt="logo" className="w-8 h-8" />*/}
                    <span className="text-lg font-semibold">AniFlix</span>
                </div>

                {/* Center Nav */}
                <nav className="hidden md:flex gap-6 text-sm font-medium relative">
                    {navItems.map((item, i) => (
                        <div key={i} className="relative group">
                            {/* Label */}
                            <span className={`flex items-center gap-1 cursor-pointer transition font-semibold group-hover:text-red-600 `} >
                                    {item.label}
                                <ChevronDown className="w-4 h-4"/>
                            </span>

                            {/* Dropdown */}
                            <div
                                className={`absolute top-full left-0 mt-2 w-44 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                                   transition-all duration-200 z-50 ${styles.dropdownOptionDiv}`}
                            >
                                {item.submenu.map((sub, j) => (
                                    <a
                                        key={j}
                                        href="#"
                                        className="block px-4 py-2 transition font-semibold"
                                    >
                                        {sub}
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </nav>


                {/* Right Icons */}
                <div className="flex items-center gap-4">
                    {/*<button className="p-2 hover:text-pink-400 transition">*/}
                    {/*    🔍*/}
                    {/*</button>*/}
                    <div className="relative group">
                        <Button children={'Get Started'} />

                        <div className={`absolute right-0 mt-2 rounded-lg shadow-lg w-40 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 ${
                                theme === 'dark' ? "bg-gray-800 text-white" : "bg-white text-gray-900"
                            }`}
                        >
                            <button className="block w-full text-left px-4 py-2 hover:bg-[#228EE5] hover:text-white transition">
                                Login
                            </button>
                            <button className="block w-full text-left px-4 py-2 hover:bg-[#228EE5] hover:text-white transition">
                                Sign Up
                            </button>
                        </div>
                    </div>

                    <Button
                        onClick={() => dispatch(toggleThemeAsync())}
                    >
                        {theme === 'dark' ? (
                            <Moon className="w-5 h-5 text-white-700"/>
                        ) : (
                            <Sun className="w-5 h-5 text-yellow-400"/>
                        )}
                    </Button>
                </div>
            </div>
        </header>
    );
};

export default Header;
