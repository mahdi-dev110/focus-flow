"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./navbar.module.css";
import Logo from "./Logo";
import '../app/global.css'
import { setdarkfalse, setdarktrue } from "@/lib/features/Theme/themeSlice";
import { useSelector, useDispatch } from "react-redux";

function Navbar() {
    let dark = useSelector((state) => state.theme.dark)
    const dispatch = useDispatch()
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");
        const savedPColor = localStorage.getItem("primary");
        const savedHColor = localStorage.getItem("hover");
        if (savedTheme === "dark") {
            dispatch(setdarktrue());
            document.body.classList.add("dark");
            
        } else {
            dispatch(setdarkfalse());
            document.body.classList.remove("dark");
        }
        if (savedPColor) {
            document.body.style.setProperty("--primary", savedPColor)
        }
        if (savedHColor) {
            document.body.style.setProperty("--primary-hover", savedHColor)
        }
    }, [dispatch]);


    const [menuOpen, setMenuOpen] = useState(false)
    const [colorMenuOpen, setColorMenuOpen] = useState(false)

    function choosetheme(color, hover) {
        document.body.style.setProperty("--primary", color)
        document.body.style.setProperty("--primary-hover", hover)
        localStorage.setItem("primary", color);
        localStorage.setItem("hover", hover);
    }
    function Themetoggle() {
        if (!dark) {
            dispatch(setdarktrue())
            document.body.classList.add("dark")
            localStorage.setItem("theme", "dark");
        } else {
            dispatch(setdarkfalse())
            document.body.classList.remove("dark")
            localStorage.setItem("theme", "light");
        }
    }

    function toggleColorMenu(e) {
        e.stopPropagation()
        setColorMenuOpen((prev) => !prev)
    }

    function closeMenus() {
        setMenuOpen(false)
        setColorMenuOpen(false)
    }

    return (
        <header className={styles.navbar}>
            <div className={styles.logo}>
                <Logo />
                Focus-flow
            </div>

            <button
                type="button"
                className={styles.hamburger}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
            >
                <span className={styles.hamburgerLine} data-open={menuOpen} />
                <span className={styles.hamburgerLine} data-open={menuOpen} />
                <span className={styles.hamburgerLine} data-open={menuOpen} />
            </button>

            <nav className={menuOpen ? `${styles.navlinks} ${styles.navlinksOpen}` : styles.navlinks}>
                <Link href="#features" onClick={closeMenus}>Features</Link>
                <Link href="#pricing" onClick={closeMenus}>Pricing</Link>
                <Link href="#how-it-works" onClick={closeMenus}>How It Works</Link>

                <div
                    type="button"
                    id="theme-toggle"
                    className={styles.themeToggle}
                    aria-label="Toggle theme"
                    onClick={Themetoggle}
                >
                    {dark ?
                        <svg className={styles.sunIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="4" />
                            <line x1="12" y1="2" x2="12" y2="4" />
                            <line x1="12" y1="20" x2="12" y2="22" />
                            <line x1="4" y1="12" x2="2" y2="12" />
                            <line x1="22" y1="12" x2="20" y2="12" />
                            <line x1="19.07" y1="4.93" x2="17.66" y2="6.34" />
                            <line x1="6.34" y1="17.66" x2="4.93" y2="19.07" />
                            <line x1="19.07" y1="19.07" x2="17.66" y2="17.66" />
                            <line x1="6.34" y1="6.34" x2="4.93" y2="4.93" />
                        </svg>
                        :
                        <svg className={styles.moonIcon} viewBox="0 0 24 24" fill="currentColor">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                    }

                    <span
                        className={styles.colorMenuTrigger}
                        role="button"
                        tabIndex={0}
                        aria-label="Choose accent color"
                        aria-expanded={colorMenuOpen}
                        onClick={toggleColorMenu}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") toggleColorMenu(e)
                        }}
                    >
                        ▾
                    </span>

                    <div
                        className={colorMenuOpen ? `${styles.colorscontainer} ${styles.colorscontainerOpen}` : styles.colorscontainer}
                        onClick={(e) => { e.stopPropagation() }}
                    >
                        <div className={styles.colorbuttons}>
                            <div style={{ backgroundColor: "#6366F1" }} onClick={() => choosetheme("#6366F1", "#4F46E5")}></div>
                            <div style={{ backgroundColor: "#3B82F6" }} onClick={() => choosetheme("#3B82F6", "#2563EB")}></div>
                            <div style={{ backgroundColor: "#06B6D4" }} onClick={() => choosetheme("#06B6D4", "#06B6D4")}></div>
                            <div style={{ backgroundColor: "#10B981" }} onClick={() => choosetheme("#10B981", "#059669")}></div>
                            <div style={{ backgroundColor: "#8B5CF6" }} onClick={() => choosetheme("#8B5CF6", "#7C3AED")}></div>
                            <div style={{ backgroundColor: "#F59E0B" }} onClick={() => choosetheme("#F59E0B", "#D97706")}></div>
                            <div style={{ backgroundColor: "#EC4899" }} onClick={() => choosetheme("#EC4899", "#DB2777")}></div>
                            <div style={{ backgroundColor: "#14B8A6" }} onClick={() => choosetheme("#14B8A6", "#0D9488")}></div>
                        </div>
                        <div className={styles.custominput}>
                            <span style={{ fontSize: "16px" }}>Custom:</span>
                            <div className={styles.primary}>
                                <span style={{ fontSize: "15px" }}>Theme</span>
                                <input type="color" name="primary" onChange={(e) => {
                                    let pcolor = e.target.value
                                    document.body.style.setProperty("--primary", pcolor)
                                        localStorage.setItem("primary", pcolor);
                                    }} />
                            </div>
                            <div className={styles.hover}>
                                <span style={{ fontSize: "15px" }}>Hover</span>
                                <input type="color" onChange={(e) => {
                                    let hcolor = e.target.value
                                    document.body.style.setProperty("--primary-hover", hcolor)
                                    localStorage.setItem("hover", hcolor);
                                }} />
                            </div>
                        </div>
                    </div>
                </div>
                <Link href="/login" className={styles.getstarted} onClick={closeMenus}>
                    Login
                </Link>
            </nav>


            {(menuOpen || colorMenuOpen) && (
                <div className={styles.overlay} onClick={closeMenus} aria-hidden="true" />
            )}
        </header>
    )
}
export default Navbar;
