import React, { useState, useContext, useEffect } from "react";
import "../styles/Gallery.css";
import { GlobalMethodsContext } from "../Context/GlobalMethodsContext";

const Gallery = () => {
  const { AllPosts } = useContext(GlobalMethodsContext);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        setLoading(true);
        const data = await AllPosts();
        
        if (data === 500) {
          console.error("Failed to fetch images");
          setImages([]);
        } else {
          setImages(data || []);
        }
      } catch (err) {
        console.error(err);
        setImages([]);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [AllPosts]);

  const openPopup = (image) => {
    setSelectedImage(image);
  };

  const closePopup = () => setSelectedImage(null);

  if (loading) {
    return <div className="loading">Loading images...</div>;
  }

  if (images.length === 0) {
    return <div className="no-images">No blogs found.</div>;
  }

  return (
    <div className="gallery-container">
      <h2>Gallery</h2>
      <div className="gallery-grid">
        {images.map((img) => (
          <div key={img.id} className="gallery-card" onClick={() => openPopup(img)}>
            <img src={img.imgUrl} alt={img.title || "Image"} />
            {img.title && <p className="caption">{img.title}</p>}
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage.imgUrl} alt={selectedImage.title} />
            <div className="popup-info">
              <h3>{selectedImage.title || "Untitled"}</h3>
              {selectedImage.metadata && (
                <div className="image-details">
                  <p><strong>Original Name:</strong> {selectedImage.metadata.originalName}</p>
                  <p><strong>Size:</strong> {Math.round(selectedImage.metadata.size / 1024)} KB</p>
                  <p><strong>Uploaded:</strong> {new Date(selectedImage.createdAt).toLocaleDateString()}</p>
                </div>
              )}
            </div>
            <button className="close-btn" onClick={closePopup}>
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;