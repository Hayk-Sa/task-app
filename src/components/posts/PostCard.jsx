import styles from "./posts.module.css";

const PostCard = ({ post, onClick }) => {
    const handleClick = () => onClick?.(post);

    return (
        <article className={styles.card}>
            <button
                type="button"
                className={styles.cardBtn}
                onClick={handleClick}
            >
                <div className={styles.thumb}>
                    <img
                        className={styles.thumbImg}
                        src={post.img}
                        srcSet={`${post.img} 1x, ${post.img_2x} 2x`}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        alt={post.title}
                        loading="lazy"
                    />
                </div>

                {post.tags && (
                    <div className={styles.category}>{post.tags}</div>
                )}

                <h3 className={styles.title}>{post.title}</h3>

                <div className={styles.meta}>
                    <span>{post.autor}</span>
                    <span>• {post.date}</span>
                    <span>• {post.views} Views</span>
                </div>

                <p className={styles.excerpt}>{post.text}</p>
            </button>
        </article>
    );
};

export default PostCard;
