import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUpload, FaTrash, FaCheckCircle, FaTimesCircle, FaPlus } from "react-icons/fa";
import "./ImageUploader.css";
import { fileUpload, getAllCars, deleteCar } from "../services/api";

const ImageUploader = () => {
  const [images, setImages] = useState([]);
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");
  const [year, setYear] = useState("");
  const [price, setPrice] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', text: string }
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedCars, setUploadedCars] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL?.replace('/cars', '') || "http://localhost:3000";

  // Cleanup object URLs to avoid memory leaks
  useEffect(() => {
    return () => {
      images.forEach((img) => URL.revokeObjectURL(img.url));
    };
  }, [images]);

  // Fetch current inventory for management list
  const fetchUploadedCars = async () => {
    setLoadingList(true);
    try {
      const data = await getAllCars();
      if (Array.isArray(data)) {
        setUploadedCars(data);
      }
    } catch (error) {
      console.error("Error fetching uploaded cars:", error);
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    fetchUploadedCars();
  }, []);

  const handleFiles = (files) => {
    const newImages = Array.from(files).map((file) => ({
      file,
      url: URL.createObjectURL(file),
      id: Math.random().toString(36).substr(2, 9),
    }));
    setImages((prev) => [...prev, ...newImages]);
    setStatus(null); // Clear any old error
  };

  const onFileSelect = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  const removeImage = (idToRemove) => {
    setImages((prev) => prev.filter((img) => img.id !== idToRemove));
  };

  const onDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const uploadFiles = async (e) => {
    e.preventDefault();
    
    if (images.length === 0) {
      setStatus({ type: "error", text: "Please select at least one image of the car." });
      return;
    }
    if (!name || !details || !year || !price) {
      setStatus({ type: "error", text: "Please fill out all the car specifications." });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    const formData = new FormData();
    images.forEach((img) => {
      formData.append("images", img.file);
    });
    formData.append("name", name);
    formData.append("details", details);
    formData.append("year", year);
    formData.append("price", price);

    try {
      const result = await fileUpload(formData);

      if (result.success || result.car) {
        setStatus({ type: "success", text: "Vehicle successfully added to inventory!" });
        setImages([]);
        setName("");
        setDetails("");
        setYear("");
        setPrice("");
        fetchUploadedCars(); // Reload the management list
      } else {
        setStatus({ type: "error", text: result.message || "Failed to save vehicle details." });
      }
    } catch (error) {
      console.error("Upload error:", error);
      setStatus({ type: "error", text: "An error occurred while uploading. Please check the backend connection." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (carId, carName) => {
    if (window.confirm(`Are you sure you want to permanently delete the ${carName}?`)) {
      setStatus(null);
      try {
        const res = await deleteCar(carId);
        if (res.message === "Car deleted successfully" || res.success) {
          setStatus({ type: "success", text: `"${carName}" deleted successfully.` });
          fetchUploadedCars(); // Refresh the list
        } else {
          setStatus({ type: "error", text: res.message || "Failed to delete the car." });
        }
      } catch (error) {
        console.error("Error deleting car:", error);
        setStatus({ type: "error", text: "Failed to connect to server for deletion." });
      }
    }
  };

  return (
    <div className="page-container">
      <div className="dashboard-grid">
        
        {/* Left Side: Car Uploader Form */}
        <div className="uploader-container">
          <div className="uploader-header">
            <h2>Add a New Car</h2>
            <p>Provide vehicle specification details and upload high-resolution images.</p>
          </div>

          {status && (
            <div className={`status-banner ${status.type}`}>
              {status.type === "success" ? <FaCheckCircle className="status-icon" /> : <FaTimesCircle className="status-icon" />}
              <span>{status.text}</span>
            </div>
          )}

          <form onSubmit={uploadFiles} className="upload-form">
            <div className="form-group">
              <label className="form-label">Car Title / Model Name</label>
              <input 
                type="text" 
                placeholder="e.g. BMW M4 Coupe" 
                value={name} 
                onChange={e => setName(e.target.value)} 
                required 
                className="form-input" 
                disabled={isSubmitting}
              />
            </div>

            <div className="row">
              <div className="form-group col">
                <label className="form-label">Manufacturing Year</label>
                <input 
                  type="number" 
                  placeholder="e.g. 2024" 
                  value={year} 
                  onChange={e => setYear(e.target.value)} 
                  required 
                  className="form-input"
                  disabled={isSubmitting}
                  min="1900"
                  max={new Date().getFullYear() + 1}
                />
              </div>
              
              <div className="form-group col">
                <label className="form-label">Price (₹)</label>
                <input 
                  type="number" 
                  placeholder="e.g. 4500000" 
                  value={price} 
                  onChange={e => setPrice(e.target.value)} 
                  required 
                  className="form-input"
                  disabled={isSubmitting}
                  min="0"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Vehicle Details / Description</label>
              <textarea 
                placeholder="Provide a detailed description of the car's condition, features, transmission type, owner history, etc." 
                value={details} 
                onChange={e => setDetails(e.target.value)} 
                required 
                className="form-input form-textarea"
                disabled={isSubmitting}
              ></textarea>
            </div>

            <div className="form-group">
              <label className="form-label">Upload Images</label>
              <div
                className={`drop-zone ${isDragging ? "dragging" : ""} ${isSubmitting ? "disabled" : ""}`}
                onDragOver={isDragging || isSubmitting ? onDragOver : undefined}
                onDragLeave={isDragging || isSubmitting ? onDragLeave : undefined}
                onDrop={isSubmitting ? undefined : onDrop}
                onClick={() => !isSubmitting && fileInputRef.current.click()}
              >
                <div className="drop-zone-content">
                  <FaUpload className="upload-icon" />
                  <p className="primary-text">Click or drag images to upload</p>
                  <p className="secondary-text">PNG, JPG, WebP up to 10MB per file</p>
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={onFileSelect}
                  multiple
                  accept="image/png, image/jpeg, image/jpg, image/webp"
                  className="file-input"
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {images.length > 0 && (
              <div className="preview-container">
                <h3 className="preview-title">Selected Images ({images.length})</h3>
                <div className="image-grid">
                  {images.map((img) => (
                    <div key={img.id} className="image-card">
                      <img src={img.url} alt="Car preview" className="preview-img" />
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeImage(img.id);
                        }}
                        title="Remove image"
                        disabled={isSubmitting}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button 
              type="submit" 
              className="submit-car-btn" 
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                "Adding Car to Inventory..."
              ) : (
                <>
                  <FaPlus className="btn-icon" /> Add Vehicle
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Side: Manage Uploaded Cars List */}
        <div className="inventory-manager-container">
          <div className="manager-header">
            <h2>Manage Inventory</h2>
            <p>View and remove vehicles currently listed on the website.</p>
          </div>

          {loadingList ? (
            <div className="manager-loading">Loading vehicles list...</div>
          ) : (
            <div className="manager-list">
              {uploadedCars.map((car) => (
                <div key={car._id} className="manager-car-card">
                  <div className="manager-car-info">
                    <div className="manager-car-thumb-container">
                      {car.images && car.images.length > 0 ? (
                        <img 
                          src={`${API_URL}/uploads/${car.images[0]}`} 
                          alt={car.name} 
                          className="manager-car-thumb"
                        />
                      ) : (
                        <div className="manager-no-image">No Image</div>
                      )}
                    </div>
                    <div className="manager-car-meta">
                      <h4>{car.name}</h4>
                      <span className="manager-car-specs">Year: {car.year} • ₹{car.price?.toLocaleString()}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleDelete(car._id, car.name)}
                    className="manager-delete-btn"
                    title="Delete vehicle from inventory"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}

              {uploadedCars.length === 0 && (
                <div className="manager-empty-state">
                  No vehicles listed in the inventory.
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default ImageUploader;
