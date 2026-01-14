import styles from "./header.module.css";

import logoIcon from "../../../assets/logo.svg";
import closeIcon from "../../../assets/close.svg";
import arrowIcon from "../../../assets/arrow.svg";

const MobileMenu = ({ open, onClose }) => {
    return (
        <>
            <div
                className={`${styles.mobileOverlay} ${
                    open ? styles.mobileOverlayOpen : ""
                }`}
                onClick={onClose}
                aria-hidden={!open}
            />

            <aside
                className={`${styles.mobileDrawer} ${
                    open ? styles.mobileDrawerOpen : ""
                }`}
                role="dialog"
                aria-modal="true"
                aria-hidden={!open}
            >
                <div className={styles.mobileHeader}>
                    <img
                        src={logoIcon}
                        alt="Logotype"
                        className={styles.mobileLogoImg}
                    />

                    <button
                        className={styles.iconBtn}
                        onClick={onClose}
                        aria-label="Close menu"
                    >
                        <img
                            src={closeIcon}
                            alt=""
                            className={styles.closeIconImg}
                        />
                    </button>
                </div>

                <nav className={styles.mobileNav} aria-label="Mobile">
                    <a
                        className={styles.mobileLink}
                        href="#demos"
                        onClick={onClose}
                    >
                        <span className={styles.mobileLinkText}>Demos</span>
                        <img
                            src={arrowIcon}
                            alt=""
                            className={styles.mobileArrowIcon}
                        />
                    </a>

                    <a
                        className={styles.mobileLink}
                        href="#post"
                        onClick={onClose}
                    >
                        <span className={styles.mobileLinkText}>Post</span>
                        <img
                            src={arrowIcon}
                            alt=""
                            className={styles.mobileArrowIcon}
                        />
                    </a>

                    <a
                        className={styles.mobileLink}
                        href="#features"
                        onClick={onClose}
                    >
                        <span className={styles.mobileLinkText}>Features</span>
                        <img
                            src={arrowIcon}
                            alt=""
                            className={styles.mobileArrowIcon}
                        />
                    </a>

                    <a
                        className={styles.mobileLink}
                        href="#categories"
                        onClick={onClose}
                    >
                        <span className={styles.mobileLinkText}>
                            Categories
                        </span>
                        <img
                            src={arrowIcon}
                            alt=""
                            className={styles.mobileArrowIcon}
                        />
                    </a>

                    <a
                        className={styles.mobileLink}
                        href="#shop"
                        onClick={onClose}
                    >
                        <span className={styles.mobileLinkText}>Shop</span>
                        <img
                            src={arrowIcon}
                            alt=""
                            className={styles.mobileArrowIcon}
                        />
                    </a>

                    <a
                        className={styles.mobileLink}
                        href="#buy-now"
                        onClick={onClose}
                    >
                        <span className={styles.mobileLinkText}>Buy Now</span>
                    </a>
                </nav>
            </aside>
        </>
    );
};

export default MobileMenu;
