import { useState } from "react";
import Container from "../Container";
import styles from "./header.module.css";
import MobileMenu from "./MobileMenu";

import { useElementHeight } from "../../../hooks/useElementHeight";
import { useLockBodyScroll } from "../../../hooks/useLockBodyScroll";

import logoIcon from "../../../assets/logo.svg";
import searchIcon from "../../../assets/search.svg";
import burgerIcon from "../../../assets/burger.svg";

const Header = () => {
    const { ref: topRef } = useElementHeight("--header-top-h");
    const [mobileOpen, setMobileOpen] = useState(false);

    useLockBodyScroll(mobileOpen, () => setMobileOpen(false));

    return (
        <header className={styles.header}>
            <div className={styles.top} ref={topRef}>
                <Container>
                    <div className={styles.topInner}>
                        <button
                            className={`${styles.iconBtn} ${styles.burgerBtn}`}
                            aria-label="Open menu"
                            onClick={() => setMobileOpen(true)}
                            type="button"
                        >
                            <img
                                src={burgerIcon}
                                alt=""
                                className={styles.iconImg}
                            />
                        </button>

                        <img
                            src={logoIcon}
                            alt="Logotype"
                            className={styles.logoImg}
                        />

                        <div className={styles.actions}>
                            <button
                                className={styles.iconBtn}
                                aria-label="Search"
                            >
                                <img
                                    src={searchIcon}
                                    alt=""
                                    className={styles.iconImg}
                                />
                            </button>
                        </div>
                    </div>
                </Container>
            </div>

            <MobileMenu
                open={mobileOpen}
                onClose={() => setMobileOpen(false)}
            />
        </header>
    );
};

export default Header;
