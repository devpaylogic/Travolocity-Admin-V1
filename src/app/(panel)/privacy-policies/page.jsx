"use client";
import { useRouter } from "next/navigation";
import { enqueueSnackbar, SnackbarProvider } from "notistack";
import React, { useEffect, useState } from "react";
import { APITemplate } from "../../../component/API/Template.js";
import CustomEditor from "../../../component/Editor.jsx";
import FileUpload from "../../../component/FileUpload.jsx";

const Page = () => {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [seo, setSeo] = useState({
    seoTitle: "",
    pageTitle: "",
    seoKeywords: "",
    canonicalUrl: "",
    seoDescription: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await APITemplate(`privacy/all`, "GET");
        if (response.data?.seo) {
          if (response.data?.seo) {
            setSeo(response.data?.seo);
          }
        }
        setName(response.data?.title);
        setImage(response.data?.bannerImage);
        setDescription(response.data?.description);
      } catch (error) {
        console.error("Error fetching privacies:", error);
      }
    };

    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("name", name);
    formData.append("image", image);
    formData.append("seo", JSON.stringify(seo));
    formData.append("description", description);

    try {
      const response = await APITemplate(`privacy/update`, "PUT", formData, {
        "content-type": "multipart/form-data",
      });
      if (response.success == true) {
        setLoading(false);
        enqueueSnackbar(
          "Updated successfully",
          { variant: "success" },
          { autoHideDuration: 500 }
        );
        setTimeout(() => {
          window.location.reload();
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
            Update Privacy Policies
          </h2>
        </div>

        <div className="card-body py-4">
          <div
            className="card shadow-lg p-5"
            style={{ backgroundColor: "#2c2c2c", color: "#fff" }}
          >
            <form onSubmit={handleSubmit}>
              <div className="row gy-3 mb-5 justify-content-center">
                <div className="fs-4 fw-medium text-white text-nowrap">
                  SEO Details
                </div>
                <div className="col-md-6">
                  <div className="d-flex flex-column gap-2 w-100">
                    <div className="fs-5 w-250 text-nowrap">Page Title</div>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Page Title"
                      value={seo?.pageTitle}
                      onChange={(e) =>
                        setSeo({ ...seo, pageTitle: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="d-flex flex-column gap-2 w-100">
                    <div className="fs-5 w-250 text-nowrap">Seo Title</div>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter SEO Title"
                      value={seo?.seoTitle}
                      onChange={(e) =>
                        setSeo({ ...seo, seoTitle: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="col-md-12">
                  <div className="d-flex flex-column gap-2 w-100">
                    <div className="fs-5 w-250 text-nowrap">Canonical Url</div>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Canonical URL"
                      value={seo?.canonicalUrl}
                      onChange={(e) =>
                        setSeo({ ...seo, canonicalUrl: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="d-flex flex-column gap-2 w-100">
                    <div className="fs-5 w-250 text-nowrap">Seo Keywords</div>
                    <textarea
                      className="form-control"
                      placeholder="Enter SEO Keywords"
                      value={seo?.seoKeywords}
                      onChange={(e) =>
                        setSeo({ ...seo, seoKeywords: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="d-flex flex-column gap-2 w-100">
                    <div className="fs-5 w-250 text-nowrap">
                      Seo Description
                    </div>
                    <textarea
                      className="form-control"
                      placeholder="Enter SEO Description"
                      value={seo?.seoDescription}
                      onChange={(e) =>
                        setSeo({ ...seo, seoDescription: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="row gy-4 mb-5">
                <div className="col-md-8">
                  <label htmlFor="name" className="form-label text-light">
                    Title
                  </label>
                  <input
                    className="form-control"
                    required
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter Title"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="col-md-4">
                  {!image ? (
                    <FileUpload
                      label="Banner Image"
                      fieldName={`image`}
                      setFieldValue={(fieldName, value) => {
                        setImage(value);
                      }}
                    />
                  ) : (
                    <div className="">
                      <label htmlFor="image" className="form-label text-light">
                        Banner Image
                      </label>
                      <div className="d-flex align-items-center gap-3">
                        <img
                          src={
                            typeof image == "string"
                              ? image
                              : URL.createObjectURL(image)
                          }
                          alt="Banner Preview"
                          style={{
                            width: "200px",
                            height: "100px",
                            objectFit: "contain",
                            border: "1px solid #ddd",
                            padding: "5px",
                          }}
                        />
                        <button
                          className="btn bg-danger py-3 px-1"
                          onClick={() => {
                            setImage(null);
                          }}
                        >
                          <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                <div className="col-md-12">
                  <label htmlFor="slug" className="form-label text-light">
                    Description
                  </label>
                  <CustomEditor
                    height={800}
                    value={description}
                    onChange={(e) => setDescription(e)}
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
                  Update Privacy Policies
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
