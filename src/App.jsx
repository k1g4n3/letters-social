import { useEffect, useState } from "react";
import Header from "./components/Header";
import CreatePostForm from "./components/CreatePostForm";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";
import { getPosts } from "./services/postServices";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('Tất cả');
  const [likedOnly, setLikedOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloading, setReloading] = useState(false);
  const filteredPosts = posts.filter(post =>
    (selectedTopic === 'Tất cả' || post.topic === selectedTopic)
    && (!likedOnly || post.liked)
  );
  const apiPostCount = posts.filter(
  post => String(post.id).startsWith("api-")
  ).length;

  const localPostCount = posts.length - apiPostCount;

  console.log("Render App");

  function handleAddPost(newPostData) {
    const now = new Date();
    const formattedTime = now.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newPost = {
      id: Date.now(),
      author: newPostData.author,
      topic: newPostData.topic,
      time: formattedTime,
      content: newPostData.content,
      likes: 0,
      liked: false,
    };

    // Thêm bài viết mới lên đầu danh sách theo nguyên tắc bất biến
    setPosts((prev) => [newPost, ...prev]);
  }

  async function handleReloadPosts() {
  try {
    setReloading(true);

    const apiPosts = await getPosts();

    setPosts((prev) => [
      ...apiPosts,
      ...prev.filter(
        post => !String(post.id).startsWith("api-")
      )
    ]);

  } catch (err) {
    console.error("Reload failed:", err);
    setError(err.message);

  } finally {
    setReloading(false);
  }
}

  function handleLike(id) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== id) return post;

        const liked = !post.liked;

        return {
          ...post,
          liked,
          likes: post.likes + (liked ? 1 : -1),
        };
      })
    );
  }

    useEffect(() => {
    const controller = new AbortController();
    async function loadPosts() {
      try {
        setLoading(true);
        setError('');
        const apiPosts = await getPosts(controller.signal);
        setPosts(current => [...current, ...apiPosts]);
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadPosts();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  return (
    <>
      <Header />
      <main className="page">
        {/* <CreatePostForm onAddPost={handleAddPost} /> */}

        <div className="feed-controls">
          <button
            type="button"
            onClick={handleReloadPosts}
            disabled={reloading}
          >
            {reloading ? "Đang tải..." : "Tải lại từ API"}
          </button>

          <button type="button" onClick={() => setShowForm(v => !v)}>
          {showForm ? 'Đóng biểu mẫu' : 'Tạo bài viết'}
          </button>
        
        <button onClick={() => setShowFeed((prev) => !prev)}>
          {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
        </button>
        </div>
        {showForm && <CreatePostForm onAddPost={handleAddPost} />}
        <div className="topic-filter-container">
            <label htmlFor="topic-filter">Chủ đề: </label>

            <select
                id="topic-filter"
                value={selectedTopic}
                onChange={e => setSelectedTopic(e.target.value)}
            >
                <option value="Tất cả">Tất cả</option>
                <option value="React">React</option>
                <option value="JavaScript">JavaScript</option>
                <option value="UI/UX">UI/UX</option>
                <option value="Chia sẻ học tập">Chia sẻ học tập</option>
            </select>
        </div>
        <div className="post-counts">
          <p>Số bài viết từ API: {apiPostCount}</p>
          <p>Số bài viết cục bộ: {localPostCount}</p>
          <p>Tổng số bài viết: {posts.length}</p>
        </div>
        <label className="liked-filter">
            <input
                type="checkbox"
                checked={likedOnly}
                onChange={e => setLikedOnly(e.target.checked)}
            />
            Chỉ xem bài đã thích
        </label>
        {loading && <p role="status">Đang tải bài viết từ API...</p>}
        {error && <p role="alert">{error}. Đang dùng dữ liệu mẫu.</p>}
        {showFeed && (<NewsFeed
                      posts={filteredPosts}
                      onLike={handleLike}
                      />
        )}
      </main>
      <Footer />
    </>
  );
}

export default App;
