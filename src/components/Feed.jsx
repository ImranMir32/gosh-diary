// import React, { useContext, useEffect, useState, useMemo } from "react";
// import Post from "./Post";
// import { GlobalMethodsContext } from "../Context/GlobalMethodsContext";
// import { GlobalStateContext } from "../Context/Global_Context";

// const Feed = ({ searchQuery = "" }) => {
//   const { AllPosts } = useContext(GlobalMethodsContext);
//   const { user } = useContext(GlobalStateContext);
//   const [allPosts, setAllPosts] = useState([]);
//   const [filteredPosts, setFilteredPosts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Filter posts based on search query
//   const filterPosts = useMemo(() => {
//     if (!searchQuery.trim()) {
//       return allPosts;
//     }
    
//     const query = searchQuery.toLowerCase();
//     return allPosts.filter(post => 
//       post.title.toLowerCase().includes(query)
//     );
//   }, [allPosts, searchQuery]);

//   useEffect(() => {
//     setFilteredPosts(filterPosts);
//   }, [filterPosts]);

//   useEffect(() => {
//     const fetchPosts = async () => {
//       try {
//         setLoading(true);
//         const data = await AllPosts();
        
//         if (data === 500) {
//           setError("Failed to fetch posts. Please try again later.");
//           setAllPosts([]);
//         } else {
//           // Add isLiked field to each post based on current user
//           const processedPosts = data.map(post => ({
//             ...post,
//             isLiked: user && post.likes ? post.likes.includes(user.id) : false,
//             isSaved: user && user.savedPhotos ? user.savedPhotos.includes(post.id) : false
//           }));
          
//           setAllPosts(processedPosts);
//           setError(null);
//         }
//       } catch (err) {
//         setError("An unexpected error occurred.");
//         setAllPosts([]);
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPosts();
//   }, [AllPosts, user]);

//   if (loading) {
//     return <div className="loading">Loading posts...</div>;
//   }

//   if (error) {
//     return <div className="error">{error}</div>;
//   }

//   return (
//     <>
//       {/* Search Results Info */}
//       {searchQuery.trim() && (
//         <div className="search-results-info">
//           <p>
//             Found {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''} 
//             {allPosts.length > 0 && ` (filtered from ${allPosts.length} total)`}
//           </p>
//           {filteredPosts.length === 0 && allPosts.length > 0 && (
//             <p className="no-results">No posts found with title containing "{searchQuery}"</p>
//           )}
//         </div>
//       )}
      
//       {/* Posts */}
//       {filteredPosts.length === 0 && !searchQuery.trim() ? (
//         <div className="no-posts">No posts available.</div>
//       ) : (
//         filteredPosts.map((p) => (
//           <Post key={p.id} post={p} />
//         ))
//       )}
//     </>
//   );
// };

// export default Feed;

import React, { useContext, useEffect, useState, useMemo } from "react";
import Post from "./Post";
import { GlobalMethodsContext } from "../Context/GlobalMethodsContext";
import { GlobalStateContext } from "../Context/Global_Context";
import admin from "../assets/admin.png";

const Feed = ({ searchQuery = "", onBlogClick }) => {
  const { AllPosts } = useContext(GlobalMethodsContext);
  const { user } = useContext(GlobalStateContext);
  const [allPosts, setAllPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Demo data for frontend view
  const demoPosts = [
    {
      id: "1",
      title: "Sunset at the Beach",
      description: "Beautiful evening at the coast with amazing colors in the sky. The sound of waves was so peaceful. This moment was captured during my vacation last summer.",
      imgUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      likes: ["user1", "user2", "user3"],
      comments: [
        { userName: "Alice", text: "Wow! This is stunning!" },
        { userName: "Bob", text: "Where was this taken?" }
      ],
      createdAt: "2024-01-15T10:30:00Z",
      userId: "demoUser1",
      username: "traveler_john"
    },
    {
      id: "2",
      title: "Morning Coffee",
      description: "Perfect start to the day with my favorite coffee blend. The aroma alone is worth waking up for!",
      imgUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      likes: ["user1", "user4", "user5", "user6"],
      comments: [
        { userName: "Charlie", text: "Love this shot! ☕" },
        { userName: "Diana", text: "What camera did you use?" }
      ],
      createdAt: "2024-01-14T08:15:00Z",
      userId: "demoUser2",
      username: "coffee_lover"
    },
    {
      id: "3",
      title: "Mountain Hike",
      description: "Reached the summit after 5 hours of hiking. The view was absolutely worth every step!",
      imgUrl: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      likes: ["user2", "user3", "user7", "user8", "user9"],
      comments: [
        { userName: "Eve", text: "Amazing achievement! 👏" },
        { userName: "Frank", text: "Which trail is this?" }
      ],
      createdAt: "2024-01-13T14:20:00Z",
      userId: "demoUser3",
      username: "adventure_seeker"
    },
    {
      id: "4",
      title: "City Lights",
      description: "The city never sleeps. Captured this during my evening walk downtown.",
      imgUrl: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      likes: ["user1", "user5", "user10"],
      comments: [
        { userName: "Grace", text: "Great night photography!" },
        { userName: "Henry", text: "What were your camera settings?" }
      ],
      createdAt: "2024-01-12T20:45:00Z",
      userId: "demoUser4",
      username: "urban_explorer"
    }
  ];

  // Filter posts based on search query
  const filterPosts = useMemo(() => {
    if (!searchQuery.trim()) {
      return allPosts;
    }
    
    const query = searchQuery.toLowerCase();
    return allPosts.filter(post => 
      (post.title && post.title.toLowerCase().includes(query)) ||
      (post.description && post.description.toLowerCase().includes(query))
    );
  }, [allPosts, searchQuery]);

  useEffect(() => {
    setFilteredPosts(filterPosts);
  }, [filterPosts]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        
        // Try to fetch from backend first
        if (AllPosts && typeof AllPosts === 'function') {
          const data = await AllPosts();
          
          if (data === 500 || !data) {
            throw new Error("Backend not available");
          }
          
          // Add isLiked field to each post based on current user
          const processedPosts = data.map(post => ({
            ...post,
            isLiked: user && post.likes ? post.likes.includes(user.id) : false,
            isSaved: user && user.savedPhotos ? user.savedPhotos.includes(post.id) : false
          }));
          
          setAllPosts(processedPosts);
          setError(null);
        } else {
          // Use demo data
          throw new Error("Using demo data");
        }
      } catch (err) {
        // Fallback to demo data
        console.log("Using demo data for frontend view");
        
        // Add interactive fields to demo posts
        const processedDemoPosts = demoPosts.map(post => ({
          ...post,
          isLiked: false,
          isSaved: false,
          likeCount: post.likes ? post.likes.length : 0,
          commentCount: post.comments ? post.comments.length : 0
        }));
        
        setAllPosts(processedDemoPosts);
        setError(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [AllPosts, user]);

  if (loading) {
    return <div className="loading">Loading posts...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="feed-container">
      {/* Search Results Info */}
      {searchQuery.trim() && (
        <div className="search-results-info">
          <p>
            Found {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''} 
            {allPosts.length > 0 && ` (filtered from ${allPosts.length} total)`}
          </p>
          {filteredPosts.length === 0 && allPosts.length > 0 && (
            <p className="no-results">No posts found with title containing "{searchQuery}"</p>
          )}
        </div>
      )}
      
      {/* Blog Cards Grid */}
      <div className="blog-cards-grid">
        {filteredPosts.length === 0 && !searchQuery.trim() ? (
          <div className="no-posts">
            <div className="no-posts-icon">📷</div>
            <h3>No posts available</h3>
            <p>Be the first to share something!</p>
          </div>
        ) : (
          filteredPosts.map((post) => (
            <div 
              key={post.id} 
              className="blog-card-wrapper"
              onClick={() => onBlogClick && onBlogClick(post)}
            >
              <div className="blog-card">
                {/* Author and Date */}
                <div className="blog-card-header">
                  <img src={admin} alt="Admin" />
                  <div className="author-info">
                    <span className="author-name">Admin</span>
                    <span className="post-date">
                      {new Date(post.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="blog-card-title">{post.title}</h3>

                {/* Truncated Description */}
                <p className="blog-card-description">
                  {post.description.length > 100 
                    ? post.description.substring(0, 100) + '...' 
                    : post.description}
                </p>

                {/* Image */}
                <div className="blog-card-image">
                  <img src={post.imgUrl} alt={post.title} />
                  <div className="blog-card-overlay">
                    <span className="read-more">Read Full Story →</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="blog-card-stats">
                  <div className="stat-item">
                    <span className="stat-icon">❤️</span>
                    <span>{post.likes?.length || 0}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-icon">💬</span>
                    <span>{post.comments?.length || 0}</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Feed;