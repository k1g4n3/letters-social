import { useState } from "react";

function PostCard({ post, onLike }) {
  const [showHeart, setShowHeart] = useState(false);
  const [animationKey, setAnimationKey] = useState(0);

  console.log("Render PostCard:", post.id);

function handleLike() {
    const isLiking = !post.liked;

    onLike(post.id);

    if (isLiking) {
        setAnimationKey((prev) => prev + 1);
        setShowHeart(true);
    } else {
        setShowHeart(false);
    }
}

  return (
    <article className="post-card">
      <div className="post-meta">
        <div>
          <strong>{post.author}</strong>
          {post.topic && <span className="topic-badge">{post.topic}</span>}
        </div>
        <span>{post.time}</span>
      </div>
      <p>{post.content}</p>
      <div className="post-actions">
        <span>{post.likes} lượt thích</span>
        <div className="like-button-container">
          {showHeart && (
            <span
              key={animationKey}
              className="floating-like-emoji"
              onAnimationEnd={() => setShowHeart(false)}
              aria-hidden="true"
            >
              ❤️
            </span>
          )}
          <button
            className={post.liked ? "liked-button" : ""}
            onClick={handleLike}
            aria-pressed={Boolean(post.liked)}
          >
            {post.liked ? "♥︎ Đã thích" : "♡ Thích"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
