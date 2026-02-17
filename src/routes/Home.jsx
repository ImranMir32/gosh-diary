import React, { useState } from "react";
import logo from "../assets/gosh_diary.png";
import upload_img from "../assets/home.png";
import search_img from "../assets/search.png";
import save_img from "../assets/save.png";
import profile from "../assets/profile.png";
import logout_img from "../assets/logout.png";
import gosh from "../assets/gosh.jpg";
import instagram_icon from "../assets/insta_icon.png";
import facebook_icon from "../assets/fb_icon.png";
import linkedin_icon from "../assets/linkedin.png";
import "../styles/Admin.css";
import "../styles/Home.css";
import SaveItems from "../components/SaveItems.jsx";
import Feed from "../components/Feed.jsx";
import BlogDetail from "../components/BlogDetail.jsx";

const Home = () => {
    const [Page, setPage] = useState("Home");
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedBlog, setSelectedBlog] = useState(null);

    const handleButtonClick = (param) => {
        setPage(param);
        setSelectedBlog(null); // Reset selected blog when changing page
    };

    const handleSearch = (e) => {
        e.preventDefault();
        // Search functionality
    };

    const handleBlogClick = (blog) => {
        setSelectedBlog(blog);
    };

    const handleBackToList = () => {
        setSelectedBlog(null);
    };

    return (
        <div>
            <div className="admin-container">
                {/* Left Sidebar */}
                <div className="admin-topic-name">
                    <img className="logo" src={logo} alt="" />
                    <div className="admin-content">
                        <div className="content-div">
                            <img src={upload_img} alt="" />
                            <p
                                onClick={() => handleButtonClick("Home")}
                                className={Page === "Home" ? "active" : "non-active"}
                            >
                                Home
                            </p>
                        </div>

                        <div className="content-div">
                            <img src={save_img} alt="" />
                            <p
                                onClick={() => handleButtonClick("Save Items")}
                                className={Page === "Save Items" ? "active" : "non-active"}
                            >
                                Save Items
                            </p>
                        </div>
                        <div className="content-div">
                            <img src={profile} alt="" />
                            <p
                                onClick={() => handleButtonClick("User Request")}
                                className={Page === "User Request" ? "active" : "non-active"}
                            >
                                Profile
                            </p>
                        </div>
                        <div className="content-div">
                            <img src={logout_img} alt="" />
                            <p
                                onClick={() => {
                                    window.location.href = "/";
                                }}
                                className={Page === "Draft" ? "active" : "non-active"}
                            >
                                Log Out
                            </p>
                        </div>
                    </div>
                </div>
                
                <div className="vertical-line"></div>
                
                {/* Main Content Area */}
                <div className="admin-topic-details-scrollview">
                    <div className="scrollable-section">
                        <div className="admin-topic-details">
                            {Page === "Home" && (
                                <>
                                    {/* Search Bar */}
                                    <div className="main-search-bar">
                                        <form onSubmit={handleSearch} className="search-form">
                                            <div className="search-input-wrapper">
                                                <img
                                                    src={search_img}
                                                    alt="Search"
                                                    className="search-icon"
                                                    onClick={handleSearch}
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="Search blogs..."
                                                    value={searchQuery}
                                                    onChange={(e) => setSearchQuery(e.target.value)}
                                                    className="search-input"
                                                />
                                                <button type="submit" className="search-button">
                                                    Search
                                                </button>
                                            </div>
                                        </form>
                                    </div>

                                    {/* Show Blog Detail or Feed */}
                                    {selectedBlog ? (
                                        <BlogDetail post={selectedBlog} onClose={handleBackToList} />
                                    ) : (
                                        <Feed searchQuery={searchQuery} onBlogClick={handleBlogClick} />
                                    )}
                                </>
                            )}
                            {Page === "Save Items" && <SaveItems />}
                        </div>
                    </div>
                </div>
                
                {/* Right Sidebar */}
                <div className="vertical-line"></div>
                <div className="simple-blogger-sidebar">
                    <div className="simple-blogger-profile">
                        <img src={gosh} alt="Blogger" className="simple-blogger-avatar" />
                        <h2 className="simple-blogger-name">Sheere Hridoy Gosh</h2>
                        <p className="simple-blogger-title">Personal Blogger</p>
                        
                        <div className="simple-social-icons">
                            <a href="#" className="social-icon-link">
                                <img src={instagram_icon} alt="Instagram" className="social-icon" />
                            </a>
                            <a href="#" className="social-icon-link">
                                <img src={facebook_icon} alt="Facebook" className="social-icon" />
                            </a>
                            <a href="#" className="social-icon-link">
                                <img src={linkedin_icon} alt="LinkedIn" className="social-icon" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;