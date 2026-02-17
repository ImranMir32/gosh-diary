// components/BlogDetail.jsx
import React, { useState, useContext } from "react";
import { GlobalMethodsContext } from "../Context/GlobalMethodsContext";
import { GlobalStateContext } from "../Context/Global_Context";
import { FaHeart, FaComment, FaBookmark, FaEllipsisH } from "react-icons/fa";
import { formatDistanceToNow } from 'date-fns';
import admin from "../assets/admin.png";

const BlogDetail = ({ post, onClose }) => {
  const { addComment, likePost, unlikePost, savePost, unsavePost } = useContext(GlobalMethodsContext);
  const { user } = useContext(GlobalStateContext);
  
  const [liked, setLiked] = useState(post.isLiked || false);
  const [saved, setSaved] = useState(post.isSaved || false);
  const [likes, setLikes] = useState(post.likes?.length || 0);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState(post.comments || []);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleLike = async () => {
    if (!user) {
      alert("Please login to like posts");
      return;
    }

    try {
      if (liked) {
        const result = await unlikePost(post.id);
        if (result && !result.error) {
          setLiked(false);
          setLikes(prev => prev - 1);
        }
      } else {
        const result = await likePost(post.id);
        if (result && !result.error) {
          setLiked(true);
          setLikes(prev => prev + 1);
        }
      }
    } catch (error) {
      console.error("Error toggling like:", error);
    }
  };

  const toggleSave = async () => {
    if (!user) {
      alert("Please login to save posts");
      return;
    }

    try {
      if (saved) {
        const result = await unsavePost(post.id);
        if (result && !result.error) {
          setSaved(false);
        }
      } else {
        const result = await savePost(post.id);
        if (result && !result.error) {
          setSaved(true);
        }
      }
    } catch (error) {
      console.error("Error toggling save:", error);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!comment.trim() || isSubmitting || !user) {
      if (!user) alert("Please login to comment");
      return;
    }

    setIsSubmitting(true);
    try {
      const commentData = {
        text: comment.trim(),
        userId: user.id,
        userName: user.name || "User",
      };

      const result = await addComment(post.id, commentData);

      if (result && !result.error) {
        const newComment = {
          userName: commentData.userName,
          userId: commentData.userId,
          text: commentData.text,
          createdAt: new Date().toISOString(),
        };

        setComments(prev => [...prev, newComment]);
        setComment("");
      }
    } catch (error) {
      console.error("Error adding comment:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (dateString) => {
    return formatDistanceToNow(new Date(dateString), { addSuffix: true });
  };

  return (
    <div className="blog-detail">
      <button className="back-button" onClick={onClose}>
        ← Back to Blogs
      </button>

      <div className="blog-detail-content">
        {/* Blog Header */}
        <div className="blog-detail-header">
          <div className="author-section">
            <div className="author-avatar">
              <img src={admin} alt="" />
            </div>
            <div className="author-info-details">
              <h3 className="author-name">Admin</h3>
              <span className="post-time">{formatDate(post.createdAt)}</span>
            </div>
          </div>
        </div>

        {/* Blog Title */}
        <h1 className="blog-detail-title">{post.title}</h1>

        {/* Blog Image */}
        <div className="blog-detail-image">
          <img src={post.imgUrl} alt={post.title} />
        </div>

        {/* Full Description */}
        <div className="blog-detail-description">
          <p>{post.description}</p>
        </div>

        {/* Stats */}
        <div className="blog-detail-stats">
          <div className="stat-item">
            <FaHeart className={liked ? "stat-icon liked" : "stat-icon"} />
            <span>{likes} Likes</span>
          </div>
          <div className="stat-item">
            <FaComment className="stat-icon" />
            <span>{comments.length} Comments</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="blog-detail-actions">
          <button
            onClick={toggleLike}
            className={`action-btn ${liked ? 'liked-btn' : ''}`}
            disabled={!user}
          >
            <FaHeart /> {liked ? 'Liked' : 'Like'}
          </button>
          <button
            className="action-btn"
            onClick={() => document.querySelector('.blog-comment-input')?.focus()}
            disabled={!user}
          >
            <FaComment /> Comment
          </button>
          <button
            onClick={toggleSave}
            className="action-btn"
          >
            <FaBookmark className={saved ? 'saved' : ''} />
            {saved ? 'Saved' : 'Save'}
          </button>
        </div>

        {/* Comments Section */}
        <div className="comments-section">
          <h3>Comments ({comments.length})</h3>
          
          <div className="comments-list">
            {comments.map((comment, index) => (
              <div key={index} className="comment-item">
                <div className="comment-header">
                  <strong>{comment.userName}</strong>
                  <span className="comment-time">
                    {comment.createdAt ? formatDate(comment.createdAt) : "Recently"}
                  </span>
                </div>
                <p className="comment-text">{comment.text}</p>
              </div>
            ))}
          </div>

          {/* Add Comment Form */}
          <div className="add-comment-section">
            <form onSubmit={handleAddComment}>
              <textarea
                className="blog-comment-input"
                placeholder={user ? "Share your thoughts..." : "Login to comment"}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows="4"
              />
              <button
                type="submit"
                className="submit-comment-btn"
                disabled={!comment.trim() || isSubmitting || !user}
              >
                {isSubmitting ? "Posting..." : "Post Comment"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;