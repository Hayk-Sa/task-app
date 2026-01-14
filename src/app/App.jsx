import Header from "../components/layout/Header/Header";
import StickyNav from "../components/layout/Header/StickyNav";
import PostsPage from "../components/posts/PostsPage";

export default function App() {
    return (
        <>
            <Header />
            <StickyNav />
            <PostsPage />
        </>
    );
}
