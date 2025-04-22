"use client";
import { useRouter } from "next/navigation";
import { enqueueSnackbar, SnackbarProvider } from "notistack";
import React, { useState, useEffect } from "react";
import FileUpload from "../../../../component/FileUpload";
import Link from "next/link";
import { APITemplate } from "../../../../component/API/Template";

const Page = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [avatar, setAvatar] = useState("");
  const [ratings, setRatings] = useState("");
  const [feedback, setFeedback] = useState("");
  const [designation, setDesignation] = useState("");
  const [packages, setPackages] = useState([]);
  const [selectedPackage, setselectedPackage] = useState("");
  const [twitterLink, setTwitterLink] = useState("https://x.com/");
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    getAllPackages();
  }, []);
  const getAllPackages = async (req, res) => {
    try {
      const response = await APITemplate("package/all", "POST");
      if (response.success == true) {
        setPackages(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("image", image);
    formData.append("avatar", avatar);
    formData.append("ratings", ratings);
    formData.append("feedback", feedback);
    formData.append("twitterLink", twitterLink);
    formData.append("designation", designation);
    formData.append("packageId", selectedPackage);
    formData.append("ratedOn", date);

    try {
      const response = await APITemplate(
        "testimonial/create",
        "POST",
        formData,
        {
          "content-type": "multipart/form-data",
        }
      );
      if (response.success == true) {
        setLoading(false);
        enqueueSnackbar(
          "Added successfully",
          { variant: "success" },
          { autoHideDuration: 500 }
        );
        setTimeout(() => {
          router.push("/testimonials");
        }, 500);
      } else {
        enqueueSnackbar(
          response.message,
          { variant: "error" },
          { autoHideDuration: 500 }
        );
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
      enqueueSnackbar(
        error.response?.data?.message || error.message,
        { variant: "error" },
        { autoHideDuration: 500 }
      );
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <SnackbarProvider />
      <div className="page-inner px-5">
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="fw-semibold text-center text-light">
            Create Testimonial
          </h2>

          <Link href={"/testimonials"} className="btn btn-danger text-nowrap">
            <span className="btn-label me-2">
              <i className="fa fa-multiply"></i>
            </span>
            Close
          </Link>
        </div>

        <div className="card-body py-4">
          <div
            className="card shadow-lg p-5"
            style={{ backgroundColor: "#2c2c2c", color: "#fff" }}
          >
            <form onSubmit={handleSubmit}>
              <div className="row gy-4 mb-4">
                <div className="col-md-6">
                  <label htmlFor="name" className="form-label text-light">
                    Testimonial Name
                  </label>
                  <input
                    className="form-control"
                    required
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter Destination Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="slug" className="form-label text-light">
                    Designation
                  </label>
                  <input
                    required
                    id="slug"
                    type="text"
                    className="form-control"
                    name="designation"
                    placeholder="Enter Designation"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <label
                    htmlFor="twitterLink"
                    className="form-label text-light"
                  >
                    Twitter link
                  </label>
                  <input
                    required
                    id="twitterLink"
                    name="twitterLink"
                    type="text"
                    className="form-control"
                    placeholder="Enter Twitter Link"
                    value={twitterLink}
                    onChange={(e) => setTwitterLink(e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label text-light">Ratings</label>
                  <input
                    required
                    type="text"
                    className="form-control"
                    placeholder="Enter Ratings"
                    value={ratings}
                    onChange={(e) => setRatings(e.target.value)}
                  />
                </div>

                <div className="col-md-3">
                  <label htmlFor="region" className="form-label text-light">
                    Package
                  </label>
                  <select
                    className="form-control"
                    name="package"
                    required
                    value={selectedPackage}
                    onChange={(e) => setselectedPackage(e.target.value)}
                  >
                    <option value="none">Select Package</option>

                    {packages?.length > 0 &&
                      packages.map((item, index) => {
                        // if (item.region == region) {
                        return (
                          <option key={index} value={item._id}>
                            {item.title}
                          </option>
                        );
                        // } else {
                        //   return index == 0 ? (
                        //     <option>No Destination found</option>
                        //   ) : null;
                        // }
                      })}
                  </select>
                </div>

                <div className="col-md-4">
                  <div className="mb-4">
                    <label className="form-label text-light">Select Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="col-md-12">
                  <label className="form-label text-light">Feedback</label>
                  <textarea
                    type="text"
                    className="form-control"
                    rows={6}
                    placeholder="Write you feedback here"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    required
                  />
                </div>

                <div className="col-md-4">
                  <FileUpload
                    label="Avatar"
                    fieldName={`avatar`}
                    setFieldValue={(fieldName, value) => {
                      setAvatar(value);
                    }}
                  />
                </div>

                <div className="col-md-4">
                  <FileUpload
                    label="Image"
                    fieldName={`image`}
                    setFieldValue={(fieldName, value) => {
                      setImage(value);
                    }}
                  />
                </div>
              </div>

              <div className="d-flex justify-content-end">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg d-flex align-items-center gap-2"
                  disabled={loading}
                >
                  {loading && (
                    <div
                      className="spinner-border spinner-border-sm"
                      role="status"
                      aria-hidden="true"
                    ></div>
                  )}
                  Save Testimonial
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
