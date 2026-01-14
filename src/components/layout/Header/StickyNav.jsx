import { useEffect, useRef, useState } from "react";
import Container from "../Container";
import styles from "./header.module.css";
import { NAV_ITEMS } from "./navData";
import arrowIcon from "../../../assets/arrow.svg";

const HIDE_AFTER = 200;

const StickyNav = () => {
    const [hidden, setHidden] = useState(false);

    const lastYRef = useRef(0);
    const downStartRef = useRef(0);
    const dirRef = useRef("up");
    const hiddenRef = useRef(false);
    const rafRef = useRef(0);

    useEffect(() => {
        lastYRef.current = window.scrollY;

        const setHiddenSafe = (next) => {
            if (hiddenRef.current === next) return;
            hiddenRef.current = next;
            setHidden(next);
        };

        const handle = () => {
            rafRef.current = 0;

            const y = window.scrollY;
            const topH =
                parseFloat(
                    getComputedStyle(document.documentElement).getPropertyValue(
                        "--header-top-h"
                    )
                ) || 0;

            const diff = y - lastYRef.current;
            const nextDir =
                diff > 0 ? "down" : diff < 0 ? "up" : dirRef.current;

            if (y <= 0) {
                dirRef.current = "up";
                downStartRef.current = 0;
                setHiddenSafe(false);
                lastYRef.current = y;
                return;
            }

            if (y <= topH) {
                dirRef.current = nextDir;
                downStartRef.current = y;
                setHiddenSafe(false);
                lastYRef.current = y;
                return;
            }

            if (nextDir !== dirRef.current) {
                dirRef.current = nextDir;
                if (nextDir === "down") downStartRef.current = y;
                else {
                    setHiddenSafe(false);
                    downStartRef.current = y;
                }
            }

            if (dirRef.current === "down") {
                const passed = y - downStartRef.current;
                if (passed >= HIDE_AFTER) setHiddenSafe(true);
            }

            lastYRef.current = y;
        };

        const onScroll = () => {
            if (rafRef.current) return;
            rafRef.current = requestAnimationFrame(handle);
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        handle();

        return () => {
            window.removeEventListener("scroll", onScroll);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, []);

    const navRowClass = `${styles.navRow} ${hidden ? styles.navHidden : ""}`;

    return (
        <div className={navRowClass}>
            <Container>
                <nav className={styles.nav} aria-label="Primary">
                    <ul className={styles.menu}>
                        {NAV_ITEMS.map((item) => (
                            <li key={item.label} className={styles.item}>
                                <a className={styles.link} href={item.href}>
                                    {item.label}
                                    {item.hasDropdown ? (
                                        <img
                                            src={arrowIcon}
                                            alt=""
                                            className={styles.arrowDownIcon}
                                            aria-hidden="true"
                                        />
                                    ) : null}
                                </a>

                                {item.submenu?.length ? (
                                    <ul className={styles.submenu}>
                                        {item.submenu.map((s) => (
                                            <li key={s.label}>
                                                <a
                                                    className={`${
                                                        styles.subLink
                                                    } ${
                                                        s.disabled
                                                            ? styles.subLinkDisabled
                                                            : ""
                                                    }`}
                                                    href={s.href}
                                                    aria-disabled={
                                                        s.disabled
                                                            ? "true"
                                                            : undefined
                                                    }
                                                    tabIndex={
                                                        s.disabled
                                                            ? -1
                                                            : undefined
                                                    }
                                                >
                                                    <span>{s.label}</span>
                                                    <span
                                                        className={
                                                            styles.arrowRight
                                                        }
                                                    >
                                                        ›
                                                    </span>
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                ) : null}
                            </li>
                        ))}
                    </ul>
                </nav>
            </Container>
        </div>
    );
};

export default StickyNav;
