import React, { useState } from "react";
import CreateBlog from "../components/CreateBlog.jsx"
import logo from "../assets/gosh_diary.png"
import upload_img from "../assets/upload.png"
import gallery_img from "../assets/gallery.png"
import logout_img from "../assets/logout.png"
import "../styles/Admin.css";
import Gallery from "../components/Gallery.jsx";


const Admin = () => {
    const [Page, setPage] = useState("Create Blog");

    const handleButtonClick = (param) => {
        setPage(param);
    };

    return (
        <div>
            <div className="admin-container">
                <div className="admin-topic-name">
                    <img className="logo" src={logo} alt="" />
                    <div className="admin-content">
                        <div className="content-div">
                            <img src={upload_img} alt="" />
                            <p
                                onClick={() => {
                                    handleButtonClick("Create Blog");
                                }}
                                className={Page === "Create Blog" ? "active" : "non-active"}
                            >
                                Create Blog
                            </p>
                        </div>

                        <div className="content-div">
                            <img src={gallery_img} alt="" />
                            <p
                                onClick={() => {
                                    handleButtonClick("Gallery");
                                }}
                                className={Page === "Gallery" ? "active" : "non-active"}
                            >
                                Gallery
                            </p>
                        </div>

                        <div className="content-div">
                            <img src={logout_img} alt="" />
                            <p
                                onClick={() => {
                                    window.location.href = "/";
                                }}
                            >
                                Log Out
                            </p>
                        </div>
                    </div>
                </div>
                <div className="vertical-line"></div>
                <div className="admin-topic-details-scrollview">
                    <div className="scrollable-section">
                        <div className="admin-topic-details">
                            {Page === "Create Blog" && <CreateBlog />}
                            {Page === "Gallery" && <Gallery />}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;