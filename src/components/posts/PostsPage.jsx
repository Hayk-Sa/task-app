import { useEffect, useMemo, useState } from "react";
import { fetchPosts } from "../../api/postsApi";
import styles from "./posts.module.css";
import SearchBar from "./SearchBar";
import PostsGrid from "./PostsGrid";
import Modal from "../layout/Modal/Modal";

const normalize = (v) => (v ?? "").toString().toLowerCase().trim();

const PostsPage = () => {
    const [posts, setPosts] = useState([]);
    const [query, setQuery] = useState("");

    const [selectedPost, setSelectedPost] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const ac = new AbortController();

        (async () => {
            try {
                setLoading(true);
                setError("");
                const data = await fetchPosts(ac.signal);
                setPosts(data);
            } catch (e) {
                if (e?.name === "AbortError") return;
                setError(
                    e?.message || "Something went wrong while loading posts."
                );
            } finally {
                setLoading(false);
            }
        })();

        return () => ac.abort();
    }, []);

    const filteredPosts = useMemo(() => {
        const q = normalize(query);
        if (!q) return posts;

        return posts.filter((p) => {
            const title = normalize(p.title);
            const text = normalize(p.text);
            return title.includes(q) || text.includes(q);
        });
    }, [posts, query]);

    const handleOpen = (post) => setSelectedPost(post);
    const handleClose = () => setSelectedPost(null);

    return (
        <main className={styles.main}>
            <SearchBar value={query} onChange={setQuery} />

            {loading && <p>Loading…</p>}

            {!loading && error && (
                <p role="alert" style={{ color: "crimson" }}>
                    {error}
                </p>
            )}

            {!loading && !error && (
                <>
                    {filteredPosts.length === 0 ? (
                        <p className={styles.notFound}>No posts found.</p>
                    ) : (
                        <PostsGrid
                            posts={filteredPosts}
                            onPostClick={handleOpen}
                        />
                    )}
                </>
            )}

            <Modal open={!!selectedPost} onClose={handleClose}>
                {selectedPost && (
                    <div>
                        <h2 style={{ marginTop: 0 }}>{selectedPost.title}</h2>
                        <p style={{ marginBottom: "1rem" }}>
                            {selectedPost.text}
                        </p>

                        <button type="button" onClick={handleClose}>
                            Close
                        </button>
                    </div>
                )}
            </Modal>
        </main>
    );
};

export default PostsPage;
