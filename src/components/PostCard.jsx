import { useState } from "react";

function getInitials(name = "Thành viên") {
  return name.trim().split(/\s+/).slice(-2).map(part => part[0]).join("").toUpperCase();
}

function PostCard({ post, onLike, onPin, onComment, onShare }) {
  const [showHeart, setShowHeart] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [avatarFailed, setAvatarFailed] = useState(false);
  const isLongPost = post.content.length > 120;
  const comments = post.comments || [];

  function handleLike() {
    const isLiking = !post.liked;
    onLike(post.id);
    if (isLiking) {
      setAnimationKey(prev => prev + 1);
      setShowHeart(true);
    } else setShowHeart(false);
  }

  function submitComment(event) {
    event.preventDefault();
    if (!commentText.trim()) return;
    onComment(post.id, commentText);
    setCommentText("");
    setShowComments(true);
  }

  return (
    <article className={`post-card ${post.pinned ? "pinned-post" : ""}`} id={`post-${post.id}`}>
      {post.pinned && <div className="pinned-label">📌 Bài viết đã ghim</div>}
      <div className="post-meta">
        <div className="post-author">
          {post.avatarUrl && !avatarFailed ? (
            <img className="profile-avatar" src={post.avatarUrl} alt={`${post.author} avatar`} onError={() => setAvatarFailed(true)} />
          ) : (
            <div className="profile-avatar avatar-fallback" aria-label={`Ảnh đại diện ${post.author}`}>{getInitials(post.author)}</div>
          )}
          <div className="post-author-details">
            <strong>{post.author}</strong>
            <span>{post.time || "Vừa xong"}</span>
          </div>
          {post.topic && <span className="topic-badge">{post.topic}</span>}
        </div>
        <button type="button" className={`pin-button ${post.pinned ? "is-pinned" : ""}`} onClick={() => onPin(post.id)} aria-pressed={Boolean(post.pinned)}>
          {post.pinned ? "📌 Đã ghim" : "📌 Ghim"}
        </button>
      </div>

      <p className="post-content">{expanded || !isLongPost ? post.content : post.content.slice(0, 120) + "..."}</p>
      {isLongPost && <button type="button" className="text-button" onClick={() => setExpanded(v => !v)}>{expanded ? "Thu gọn" : "Xem thêm"}</button>}
      {post.imageUrl && <img className="post-image" src={post.imageUrl} alt={`Ảnh trong bài viết của ${post.author}`} loading="lazy" onError={event => { event.currentTarget.style.display = "none"; }} />}
      {post.location && (
        <a
          className="post-location-link"
          href={`https://www.openstreetmap.org/?mlat=${post.location.lat}&mlon=${post.location.lng}#map=16/${post.location.lat}/${post.location.lng}`}
          target="_blank"
          rel="noreferrer"
        >
          <span aria-hidden="true">📍</span> {post.location.label || `${post.location.lat.toFixed(5)}, ${post.location.lng.toFixed(5)}`}
          <span className="post-location-coordinates">({post.location.lat.toFixed(5)}, {post.location.lng.toFixed(5)})</span>
        </a>
      )}

      <div className="post-engagement-summary">
        <span>{post.likes || 0} lượt thích</span>
        <button type="button" className="text-button" onClick={() => setShowComments(v => !v)}>{comments.length} bình luận</button>
      </div>
      <div className="post-actions">
        <div className="like-button-container">
          {showHeart && <span key={animationKey} className="floating-like-emoji" onAnimationEnd={() => setShowHeart(false)} aria-hidden="true">❤️</span>}
          <button type="button" className={post.liked ? "liked-button" : ""} onClick={handleLike} aria-pressed={Boolean(post.liked)}>{post.liked ? "♥︎ Đã thích" : "♡ Thích"}</button>
        </div>
        <button type="button" className="secondary-post-action" onClick={() => setShowComments(v => !v)}>💬 Bình luận</button>
        <button type="button" className="secondary-post-action" onClick={() => onShare(post)}>↗ Chia sẻ</button>
      </div>

      {showComments && (
        <section className="comments-section">
          <h3>Bình luận ({comments.length})</h3>
          {comments.length > 0 ? comments.map(comment => (
            <div className="comment-item" key={comment.id}>
              <div className="comment-avatar">{getInitials(comment.author)}</div>
              <div className="comment-bubble"><strong>{comment.author}</strong><p>{comment.text}</p><small>{comment.time}</small></div>
            </div>
          )) : <p className="no-comments">Chưa có bình luận. Hãy bắt đầu cuộc trò chuyện!</p>}
          <form className="comment-form" onSubmit={submitComment}>
            <input value={commentText} onChange={event => setCommentText(event.target.value)} placeholder="Viết bình luận..." aria-label="Viết bình luận" />
            <button type="submit" disabled={!commentText.trim()}>Gửi</button>
          </form>
        </section>
      )}
    </article>
  );
}

export default PostCard;
