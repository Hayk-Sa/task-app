import styles from "./posts.module.css";

const SearchBar = ({ value, onChange }) => {
    return (
        <div className={styles.searchWrap}>
            <label className={styles.searchLabel} htmlFor="post-search">
                Search
            </label>

            <input
                id="post-search"
                className={styles.searchInput}
                type="search"
                placeholder="Search posts…"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
};

export default SearchBar;
