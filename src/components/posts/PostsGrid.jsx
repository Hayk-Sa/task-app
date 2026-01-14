import styles from "./posts.module.css";
import PostCard from "./PostCard";

const PostsGrid = ({ posts, onPostClick }) => {
    return (
        <section className={styles.grid} aria-label="Posts">
            {posts.map((post) => (
                <PostCard
                    key={`${post.title}-${post.date}-${post.img}`}
                    post={post}
                    onClick={onPostClick}
                />
            ))}
        </section>
    );
};

export default PostsGrid;
