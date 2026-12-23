import { useEffect } from "react";
import PostCard from "./PostCard";
function NewsFeed({ posts, onLike }) {
  console.log("Render NewsFeed");
  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);
  if (posts.length === 0) {
    return <section className="empty-feed">Chưa có bài viết nào. Hãy đăng bài đầu tiên!</section>;
  };
  return (
    <section className="feed">
      <h2 style = {{ color: '#00a18f' }}>Bảng tin ({posts.length} bài viết)</h2>
      {posts.map(post => <PostCard key={post.id} post={post} onLike={onLike} />)}
    </section>
  );
}
export default NewsFeed;
