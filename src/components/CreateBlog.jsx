import React, { useRef, useState, useContext } from "react";
import "../styles/Upload.css";
import { GlobalMethodsContext } from "../Context/GlobalMethodsContext";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CreateBlog = () => {
  const { uploadPost } = useContext(GlobalMethodsContext);
  const navigate = useNavigate();

  const inputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [caption, setCaption] = useState("");
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setPreview(null);
    setCaption("");
    setDescription("");
    setSelectedFile(null);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      toast.warning("Please select an image first");
      return;
    }

    if (isUploading) return;

    setIsUploading(true);

    try {
      // Create FormData object
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('title', caption || "");
      formData.append('description', description || "");

      // Add metadata if needed by backend
      formData.append('metadata', JSON.stringify({
        originalName: selectedFile.name,
        size: selectedFile.size,
        type: selectedFile.type
      }));

      const result = await uploadPost(formData);

      if (result && !result.error) {
        // Upload successful
        toast.success("Post uploaded successfully!");
        // Reset form
        removeImage();
        navigate("/admin-panel");
      } else {
        toast.error(result?.error || "Failed to upload post");
      }
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("An error occurred during upload");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="create-post-wrapper">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <div className="create-post-card">
        <div className="create-post-header">
          <h3>Create new Blog</h3>
          {preview && (
            <button
              className="share-btn"
              onClick={handleUpload}
              disabled={isUploading}
            >
              {isUploading ? "Uploading..." : "Upload"}
            </button>
          )}
        </div>

        {!preview && (
          <div className="create-post-body">
            <div className="upload-icon">📷</div>
            <button
              className="select-btn"
              onClick={() => inputRef.current.click()}
            >
              Select from computer
            </button>

            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={handleFileChange}
            />
          </div>
        )}

        {preview && (
          <div className="post-editor-vertical">
            <div className="text-content-section">
              <div className="caption-section">
                <label htmlFor="caption">Caption</label>
                <textarea
                  id="caption"
                  placeholder="Write a short caption..."
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  maxLength={100}
                />
                <div className="char-counter">{caption.length}/100</div>
              </div>

              <div className="description-section">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  placeholder="Add more details about this post..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={6}
                  maxLength={500}
                />
                <div className="char-counter">{description.length}/500</div>
              </div>
            </div>

            <div className="image-preview-section">
              <button
                className="remove-btn"
                onClick={removeImage}
                disabled={isUploading}
                title="Remove image"
              >
                ✕
              </button>
              <div className="image-wrapper">
                <img src={preview} alt="preview" />
              </div>
              <div className="image-info">
                <p>Image Preview</p>
                {selectedFile && (
                  <span className="file-info">
                    {selectedFile.name} • {(selectedFile.size / 1024).toFixed(0)} KB
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default CreateBlog;