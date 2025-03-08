"use client";
import Link from "next/link";
import { enqueueSnackbar, SnackbarProvider } from "notistack";
import React, { useEffect, useState } from "react";
import { APITemplate } from "../../../../../component/API/Template";
import FileUpload from "../../../../../component/FileUpload";

const Page = ({ params }) => {
  const { id } = params;
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [image, setImage] = useState("");
  const [seo, setSeo] = useState({
    seoTitle: "",
    pageTitle: "",
    seoKeywords: "",
    canonicalUrl: "",
    seoDescription: "",
  });

  const [heroSection, setHeroSection] = useState([
    {
      title: "Ocean Breeze and Serene Beachfront Getaways",
      description:
        "Let the calming ocean breeze refresh your soul while you unwind by the sea.",
      image: "",
    },
    {
      title: "A Tropical Escape to Your Dream Destination",
      description:
        "Relax on golden sands and watch the waves kiss the shore—your perfect beach retreat.",
      image: "",
    },
  ]);

  const [gallerySection, setGallerySection] = useState({
    highlightedTitle: "",
    title: "Explore the world of beaches",
    description: "",
    images: ["", "", "", "", "", ""],
  });

  const [destinationSection, setDestinationSection] = useState({
    highlightedTitle: "East Asia",
    title: "Destination",
    description: "",
  });

  const [packagesSection, setPackagesSection] = useState({
    highlightedTitle: "East Asia",
    title: "Luxury Maldives trip",
    description:
      "Indulge in opulence with Travelocity's exclusive luxury trips to the Maldives. Experience unparalleled extravagance in overwater bungalows adorned with lavish amenities, dine on gourmet cuisine amidst panoramic ocean views, and rejuvenate with bespoke spa treatments.",
  });

  useEffect(() => {
    const fetchData = async () => {
      if (id) {
        try {
          const response = await APITemplate(`experience/${id}`, "GET");
          if (response.data?.seo) {
            setSeo(response.data?.seo);
          }
          setTitle(response.data?.title);
          setSlug(response.data?.slug);
          setImage(response.data?.image);
          setHeroSection(response.data?.heroSection);
          setGallerySection(response.data?.gallerySection);
          setPackagesSection(response.data?.packageSection);
          setDestinationSection(response.data?.destinationSection);
        } catch (error) {
          console.error("Error fetching p2p:", error);
        }
      }
    };

    fetchData();
  }, [id]);

  const handleHeroSectionChange = (index, field, value) => {
    setHeroSection((prevState) => {
      const updatedHeroSection = [...prevState];
      updatedHeroSection[index][field] = value;
      return updatedHeroSection;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (
      !slug ||
      !title ||
      !image ||
      // !seo?.pageTitle ||
      // !seo?.seoTitle ||
      // !seo?.canonicalUrl ||
      !heroSection ||
      !gallerySection?.title ||
      !gallerySection?.highlightedTitle ||
      !destinationSection?.title ||
      !destinationSection?.highlightedTitle ||
      !packagesSection?.title ||
      !packagesSection?.highlightedTitle
    ) {
      enqueueSnackbar(
        "Fill all the fields.",
        { variant: "error" },
        { autoHideDuration: 500 }
      );
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("slug", slug);
    formData.append("seo", JSON.stringify(seo));
    formData.append("heroSection", JSON.stringify(heroSection));
    formData.append("gallerySection", JSON.stringify(gallerySection));
    formData.append("destinationSection", JSON.stringify(destinationSection));
    formData.append("packageSection", JSON.stringify(packagesSection));

    formData.append("experienceImage", image);

    heroSection.map((item, index) => {
      formData.append("heroSectionImage" + index, item.image);
    });

    gallerySection.images.map((image, index) => {
      if (image && image !== "") {
        formData.append(`gallerySection_${index}`, image);
      }
    });

    try {
      const response = await APITemplate(`experience/${id}`, "PUT", formData, {
        "content-type": "multipart/form-data",
      });

      if (response.success) {
        setLoading(false);
        enqueueSnackbar(
          "Package added successfully!",
          { variant: "success" },
          { autoHideDuration: 500 }
        );
        window.location.reload();
      } else {
        setLoading(false);
        enqueueSnackbar(
          response.message,
          { variant: "error" },
          { autoHideDuration: 500 }
        );
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
      enqueueSnackbar(
        error.message,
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
            Create Experience
          </h2>

          <Link href={"/experiences"} className="btn btn-danger text-nowrap">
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

              <div className="row gy-3 align-items-center mb-4">
                <div className="col-md-4">
                  <label className="form-label text-light">Title</label>
                  <input
                    type="text"
                    className="form-control"
                    value={title}
                    onChange={(e) => {
                      const createSlug = e.target.value
                        .replace(/\s+/g, "-")
                        .toLowerCase();
                      setTitle(e.target.value);
                      setSlug(createSlug);
                    }}
                  />
                </div>
                <div className="col-md-4">
                  <label htmlFor="slug" className="form-label text-light">
                    Experience Slug
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="slug"
                    name="slug"
                    placeholder="Enter Package Slug"
                    required
                    value={slug}
                  />
                </div>
                <div className="col-md-4">
                  {!image ? (
                    <FileUpload
                      label="Experience Image"
                      fieldName={`image`}
                      setFieldValue={(fieldName, value) => setImage(value)}
                    />
                  ) : (
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={
                          typeof image == "string"
                            ? image
                            : URL.createObjectURL(image)
                        }
                        alt="Document Preview"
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
                  )}
                </div>
              </div>

              <div className="">
                {/* Hero Section */}
                <h4 className="text-light fs-2 fw-semibold mb-2">
                  Hero Section
                </h4>
                {heroSection?.length > 0 &&
                  heroSection.map((item, index) => (
                    <div key={index} className="row mb-4 ps-3">
                      <div className="col-md-4">
                        <label className="form-label text-light">Title</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Hero Title"
                          value={item?.title}
                          onChange={(e) =>
                            handleHeroSectionChange(
                              index,
                              "title",
                              e.target.value
                            )
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label text-light">
                          Description
                        </label>
                        <textarea
                          className="form-control"
                          placeholder="Enter Hero Description"
                          rows="2"
                          value={item?.description}
                          onChange={(e) =>
                            handleHeroSectionChange(
                              index,
                              "description",
                              e.target.value
                            )
                          }
                        ></textarea>
                      </div>
                      <div className="col-md-4">
                        {!item?.image ? (
                          <FileUpload
                            label="Hero Image"
                            fieldName={`Hero Image ${index + 1}`}
                            setFieldValue={(fieldName, value) =>
                              handleHeroSectionChange(index, "image", value)
                            }
                          />
                        ) : (
                          <div className="d-flex align-items-center gap-3">
                            <img
                              src={
                                typeof item?.image == "string"
                                  ? item?.image
                                  : URL.createObjectURL(item?.image)
                              }
                              alt="Document Preview"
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
                                handleHeroSectionChange(index, "image", "");
                              }}
                            >
                              <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                            </button>
                          </div>
                        )}
                      </div>
                      <div className="col-md-1">
                        {index > 0 && (
                          <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() =>
                              setHeroSection((prevState) => {
                                const updatedHeroSection = prevState.filter(
                                  (_, i) => i !== index
                                );
                                return updatedHeroSection;
                              })
                            }
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                <div className="ms-3">
                  <button
                    type="button"
                    className="btn btn-outline-light "
                    onClick={() =>
                      setHeroSection((prevState) => [
                        ...prevState,
                        { title: "", description: "", image: "" },
                      ])
                    }
                  >
                    Add Hero Section
                  </button>
                </div>
              </div>

              {/* Gallery Section */}
              <div className="my-5">
                <h4 className="text-light fs-3 fw-semibold">Gallery Section</h4>
                <div className="row gy-3 align-items-center mb-4 ps-3">
                  <div className="col-md-4">
                    <label className="form-label text-light">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      value={gallerySection?.title}
                      onChange={(e) =>
                        setGallerySection((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                    />
                  </div>{" "}
                  <div className="col-md-4">
                    <label className="form-label text-light">
                      Highlighted Title
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={gallerySection?.highlightedTitle}
                      onChange={(e) =>
                        setGallerySection((prev) => ({
                          ...prev,
                          highlightedTitle: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label text-light">Description</label>
                    <input
                      type="text"
                      className="form-control"
                      value={gallerySection?.description}
                      onChange={(e) =>
                        setGallerySection((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }))
                      }
                    />
                  </div>
                  {gallerySection?.images?.length > 0 &&
                    gallerySection?.images.map((image, index) => {
                      return (
                        <div key={index} className="col-md-4">
                          {!image ? (
                            <FileUpload
                              key={index}
                              label={`Image ${index + 1}`}
                              fieldName={`image ${index + 1}`}
                              setFieldValue={(fieldName, value) => {
                                const updatedImages = [
                                  ...gallerySection.images,
                                ];
                                updatedImages[index] = value;
                                setGallerySection((prevState) => {
                                  return {
                                    ...prevState,
                                    images: [...updatedImages],
                                  };
                                });
                              }}
                            />
                          ) : (
                            <div className="d-flex align-items-center gap-3">
                              <img
                                src={
                                  typeof image == "string"
                                    ? image
                                    : URL.createObjectURL(image)
                                }
                                alt="Document Preview"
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
                                  const updatedImages = [
                                    ...gallerySection?.images,
                                  ];
                                  updatedImages[index] = "";
                                  const updatedGallery = {
                                    ...gallerySection,
                                    images: [...updatedImages],
                                  };
                                  setGallerySection(updatedGallery);
                                }}
                              >
                                <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  <div className="">
                    <button
                      type="button"
                      className="btn btn-outline-light "
                      onClick={() =>
                        setGallerySection((prevState) => {
                          return {
                            ...prevState,
                            images: [...prevState?.images, ""],
                          };
                        })
                      }
                    >
                      Add one more image
                    </button>
                  </div>
                </div>
              </div>

              {/* Destination Section */}
              <div className="my-5">
                <h4 className="text-light fs-3 fw-semibold">
                  Destination Section
                </h4>
                <div className="row gy-3 align-items-start mb-4 ps-3">
                  <div className="col-md-4">
                    <label className="form-label text-light">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      value={destinationSection?.title}
                      onChange={(e) =>
                        setDestinationSection((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                    />
                  </div>{" "}
                  <div className="col-md-4">
                    <label className="form-label text-light">
                      Highlighted Title
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={destinationSection?.highlightedTitle}
                      onChange={(e) =>
                        setDestinationSection((prev) => ({
                          ...prev,
                          highlightedTitle: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label text-light">Description</label>
                    <textarea
                      type="text"
                      className="form-control"
                      value={destinationSection?.description}
                      onChange={(e) =>
                        setDestinationSection((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }))
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Packages Section */}
              <div className="my-5">
                <h4 className="text-light fs-3 fw-semibold">Package Section</h4>
                <div className="row gy-3 align-items-start mb-4 ps-3">
                  <div className="col-md-4">
                    <label className="form-label text-light">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      value={packagesSection?.title}
                      onChange={(e) =>
                        setPackagesSection((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                    />
                  </div>{" "}
                  <div className="col-md-4">
                    <label className="form-label text-light">
                      Highlighted Title
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={packagesSection?.highlightedTitle}
                      onChange={(e) =>
                        setPackagesSection((prev) => ({
                          ...prev,
                          highlightedTitle: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label text-light">Description</label>
                    <textarea
                      type="text"
                      className="form-control"
                      value={packagesSection?.description}
                      onChange={(e) =>
                        setPackagesSection((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }))
                      }
                    />
                  </div>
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
                  Save Experience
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
