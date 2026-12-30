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
  const [showSidebar, setShowSidebar] = useState(true);
  const filteredPosts = [...posts]
    .filter(post =>
      (selectedTopic === 'Tất cả' || post.topic === selectedTopic)
      && (!likedOnly || post.liked)
    )
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned))); 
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
      imageUrl: newPostData.imageUrl || '',
      location: newPostData.location || null,
      avatarUrl: '',
      likes: 0,
      liked: false,
      pinned: false,
      comments: [],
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

  function handlePin(id) {
    setPosts(prev => prev.map(post =>
      post.id === id ? { ...post, pinned: !post.pinned } : post
    ));
  }

  function handleComment(id, text) {
    const cleanText = text.trim();
    if (!cleanText) return;
    const comment = { id: `${Date.now()}-${Math.random()}`, author: 'Bạn', text: cleanText, time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) };
    setPosts(prev => prev.map(post =>
      post.id === id ? { ...post, comments: [...(post.comments || []), comment] } : post
    ));
  }

  async function handleShare(post) {
    const shareUrl = `${window.location.origin}${window.location.pathname}#post-${post.id}`;
    const shareData = { title: `Bài viết của ${post.author}`, text: post.content, url: shareUrl };
    try {
      if (navigator.share) await navigator.share(shareData);
      else { await navigator.clipboard.writeText(`${post.content}\n${shareUrl}`); window.alert('Đã sao chép liên kết bài viết!'); }
    } catch (err) {
      if (err.name !== 'AbortError') {
        try { await navigator.clipboard.writeText(`${post.content}\n${shareUrl}`); window.alert('Đã sao chép liên kết bài viết!'); }
        catch { window.alert('Không thể chia sẻ tự động. Hãy sao chép đường dẫn trên thanh địa chỉ.'); }
      }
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
      <Header
        showSidebar={showSidebar}
        onToggleSidebar={() => setShowSidebar(prev => !prev)}
      />

      <main
        className={`page dashboard-layout ${
          showSidebar ? "" : "sidebar-hidden"
        }`}
      >

        {/* LEFT FEED - 2/3 */}
        <section className="dashboard-feed">

          <div className="feed-heading">
            <h2>Bảng tin</h2>
            <button
              type="button"
              className="create-post-toggle"
              onClick={() => setShowForm(v => !v)}
            >
              {showForm ? "Đóng biểu mẫu" : "Tạo bài viết"}
            </button>
          </div>

          {showForm && (
            <CreatePostForm onAddPost={handleAddPost} />
          )}

          {error && (
            <p className="error-text">{error}</p>
          )}

          {showFeed && (
            filteredPosts.length > 0 ? (
              <NewsFeed
                posts={filteredPosts}
                onLike={handleLike}
                onPin={handlePin}
                onComment={handleComment}
                onShare={handleShare}
              />
            ) : (
              <div className="empty-feed">
                Không tìm thấy bài viết nào.
              </div>
            )
          )}

          {!showFeed && (
            <div className="empty-feed">
              Bảng tin hiện đang được ẩn.
            </div>
          )}

        </section>


        {/* RIGHT DASHBOARD - 1/3 */}
        <aside className="dashboard-sidebar">

          <h2>Control Panel</h2>

          <div className="sidebar-buttons">
            <button
              type="button"
              onClick={handleReloadPosts}
              disabled={reloading}
            >
              {reloading ? "Đang tải..." : "Tải lại từ API"}
            </button>

            <button
              type="button"
              onClick={() => setShowFeed(prev => !prev)}
            >
              {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
            </button>
          </div>

          <div className="sidebar-filters">

            <h3>Bộ lọc bài viết</h3>

            <div className="topic-filter-container">
              <label htmlFor="topic-filter">Chủ đề:</label>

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

            <label className="liked-filter">
              <input
                type="checkbox"
                checked={likedOnly}
                onChange={e => setLikedOnly(e.target.checked)}
              />
              Chỉ xem bài đã thích
            </label>

          </div>

          <div className="post-statistics">
            <h3>Thống kê</h3>
            <p>Số bài viết từ API: {apiPostCount}</p>
            <p>Số bài viết cục bộ: {localPostCount}</p>
            <p>Tổng số bài viết: {posts.length}</p>
          </div>

        </aside>
      </main>

      <Footer />
    </>
  );
}

export default App;
