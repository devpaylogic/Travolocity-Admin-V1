"use client";
import { SnackbarProvider } from "notistack";
import { useState } from "react";

const Page = () => {
  const [formData, setFormData] = useState({
    title: "",
    highlightedTitle: "",
    location: "",
    currency: "",
    href: "",
    isBest: false,
    isFeatured: false,
    isFriendly: false,
    isFamily: false,
    image: "",
    pricing: "",
    unit: "",
    rating: "",
    review: "",
    availabilityLink: "",
    enquiryLink: "",
    flight: "",
    leavingFrom: "",
    leavingOn: "",
    totalRooms: "",
    guestLimits: "",
    detailsTitle: "",
    detailsDescription: "",
    glanceTitle: "",
    glanceDescription: "",
    glanceImage1: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="container ">
      <SnackbarProvider />
      <div className="page-inner px-5">
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="fw-bold ">Add new package</h2>
        </div>

        <div className="row justify-content-center">
          <div className="card shadow-lg p-5">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Package Title</label>
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter the title of the package"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Highlighted Title</label>
                <input
                  type="text"
                  name="highlightedTitle"
                  className="form-control"
                  value={formData.highlightedTitle}
                  onChange={handleChange}
                  placeholder="Enter the highlighted title"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  name="location"
                  className="form-control"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Enter the location"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Currency</label>
                <input
                  type="text"
                  name="currency"
                  className="form-control"
                  value={formData.currency}
                  onChange={handleChange}
                  placeholder="Enter currency"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Features</label>
                <div className="d-flex gap-3">
                  <div className="form-check">
                    <input
                      type="checkbox"
                      name="isBest"
                      checked={formData.isBest}
                      onChange={handleChange}
                      className="form-check-input"
                    />
                    <label className="form-check-label">Best</label>
                  </div>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      name="isFeatured"
                      checked={formData.isFeatured}
                      onChange={handleChange}
                      className="form-check-input"
                    />
                    <label className="form-check-label">Featured</label>
                  </div>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      name="isFriendly"
                      checked={formData.isFriendly}
                      onChange={handleChange}
                      className="form-check-input"
                    />
                    <label className="form-check-label">Friendly</label>
                  </div>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      name="isFamily"
                      checked={formData.isFamily}
                      onChange={handleChange}
                      className="form-check-input"
                    />
                    <label className="form-check-label">Family</label>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Image URL</label>
                <input
                  type="url"
                  name="image"
                  className="form-control"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="Enter the image URL"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Pricing</label>
                <input
                  type="text"
                  name="pricing"
                  className="form-control"
                  value={formData.pricing}
                  onChange={handleChange}
                  placeholder="Enter the pricing details"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Rating</label>
                <input
                  type="number"
                  name="rating"
                  className="form-control"
                  value={formData.rating}
                  onChange={handleChange}
                  placeholder="Enter a rating from 1 to 5"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Leaving From</label>
                <input
                  type="text"
                  name="leavingFrom"
                  className="form-control"
                  value={formData.leavingFrom}
                  onChange={handleChange}
                  placeholder="Where is it leaving from?"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Leaving On</label>
                <input
                  type="date"
                  name="leavingOn"
                  className="form-control"
                  value={formData.leavingOn}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="btn btn-lg btn-primary text-light mt-4 px-5 py-3 rounded-4"
                >
                  Submit Package
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
