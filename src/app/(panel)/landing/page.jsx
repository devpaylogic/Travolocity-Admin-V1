"use client";
import { enqueueSnackbar, SnackbarProvider } from "notistack";
import React, { useEffect, useRef, useState } from "react";
import { APITemplate } from "../../../component/API/Template.js";
import FileUpload from "../../../component/FileUpload.jsx";

const Page = () => {
  const dropdownRefs = [useRef(0), useRef(1), useRef(2)];
  const [loading, setLoading] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [packages, setPackages] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [seo, setSeo] = useState({
    seoTitle: "",
    pageTitle: "",
    seoKeywords: "",
    canonicalUrl: "",
    seoDescription: "",
  });
  const [heroSection, setHeroSection] = useState([
    {
      title: "ef",
      description: "ffe",
      image: "",
    },
    {
      title: "",
      description: "",
      image: "",
    },
  ]);

  const [aboutSection, setAboutSection] = useState({
    title: "",
    description: "",
    mainImage: "",
    subImage: "",
  });

  const [servicesSection, setServicesSection] = useState([
    { title: "", description: "", icon: "" },
    { title: "", description: "", icon: "" },
    { title: "", description: "", icon: "" },
  ]);

  const [topDestinationsSection, setTopDestinationsSection] = useState({
    title: "",
    highlightedTitle: "",
    description: "",
    destinations: [],
  });

  const [exploreDestinationsSection, setExploreDestinationsSection] = useState({
    title: "",
    highlightedTitle: "",
    description: "",
    destinations: [],
  });

  const [packagesSection, setPackagesSection] = useState({
    title: "",
    highlightedTitle: "",
    description: "",
    packages: [],
  });

  const handleClickOutside = (event) => {
    if (
      !dropdownRefs.some(
        (ref) => ref.current && ref.current.contains(event.target)
      )
    ) {
      setOpenDropdown(null);
    }
  };

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  const handleSelection = (id, section) => {
    if (section == "top") {
      setTopDestinationsSection((prev) => ({
        ...prev,
        destinations: Array.isArray(prev.destinations)
          ? prev.destinations.includes(id)
            ? prev.destinations.filter((item) => item !== id)
            : [...prev.destinations, id]
          : [id],
      }));
    } else if (section == "explore") {
      setExploreDestinationsSection((prev) => ({
        ...prev,
        destinations: Array.isArray(prev?.destinations)
          ? prev.destinations.includes(id)
            ? prev.destinations.filter((item) => item !== id)
            : [...prev.destinations, id]
          : [id],
      }));
    } else if (section == "packages") {
      setPackagesSection((prev) => ({
        ...prev,
        packages: Array.isArray(prev?.packages)
          ? prev.packages.includes(id)
            ? prev.packages.filter((item) => item !== id)
            : [...prev.packages, id]
          : [id],
      }));
    }
  };

  const handleHeroSectionChange = (index, field, value) => {
    setHeroSection((prevState) => {
      const updatedHeroSection = [...prevState];
      updatedHeroSection[index][field] = value;
      return updatedHeroSection;
    });
  };

  const handleServiceSectionChange = (index, field, value) => {
    setServicesSection((prevState) => {
      const updatedServiceSection = [...prevState];
      updatedServiceSection[index][field] = value;
      return updatedServiceSection;
    });
  };

  const getAllDestinations = async (req, res) => {
    try {
      const response = await APITemplate("destination/all", "POST");
      if (response.success == true) {
        setDestinations(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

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

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await APITemplate(`landing/all`, "GET");
        setHeroSection(
          response.data?.heroSection?.length > 0
            ? response.data?.heroSection
            : heroSection
        );
        setAboutSection(response.data?.aboutSection);
        setServicesSection(
          response.data?.servicesSection?.length > 0
            ? response.data?.servicesSection
            : servicesSection
        );
        setTopDestinationsSection(response.data?.topDestinationsSection);
        setExploreDestinationsSection(
          response.data?.exploreDestinationsSection
        );
        if (response.data?.seo) {
          setSeo(response.data?.seo);
        }
        setPackagesSection(response.data?.packagesSection);
      } catch (error) {
        console.error("Error fetching Landing Data:", error);
      }
    };

    fetchData();
    getAllPackages();
    getAllDestinations();
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("seo", JSON.stringify(seo));
    formData.append("heroSection", JSON.stringify(heroSection));
    formData.append("aboutSection", JSON.stringify(aboutSection));
    formData.append("servicesSection", JSON.stringify(servicesSection));
    formData.append(
      "topDestinationsSection",
      JSON.stringify(topDestinationsSection)
    );
    formData.append(
      "exploreDestinationsSection",
      JSON.stringify(exploreDestinationsSection)
    );
    formData.append("packagesSection", JSON.stringify(packagesSection));

    heroSection.map((item, index) => {
      formData.append("heroSectionImage" + index, item.image);
    });

    servicesSection.map((item, index) => {
      formData.append("serviceIcon" + index, item.icon);
    });

    formData.append("aboutSectionMainImage", aboutSection?.mainImage);
    formData.append("aboutSectionSubImage", aboutSection?.subImage);

    try {
      const response = await APITemplate(`landing/update`, "PUT", formData, {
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
    <div>
      <div className="container">
        <SnackbarProvider />
        <div className="page-inner px-5">
          <div className="d-flex justify-content-between align-items-center">
            <h2 className="fw-semibold text-center text-light">
              Update Settings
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
                      <div className="fs-5 w-250 text-nowrap">
                        Canonical Url
                      </div>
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

                <div className="row gy-4 mb-4">
                  {/* Hero Section */}
                  <div className="">
                    <h4 className="text-light fs-2 fw-semibold mb-2">
                      Hero Section
                    </h4>
                    {heroSection?.length > 0 &&
                      heroSection.map((item, index) => (
                        <div key={index} className="row mb-4 ps-3">
                          <div className="col-md-4">
                            <label className="form-label text-light">
                              Title
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Enter Hero Title"
                              value={item.title}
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
                              value={item.description}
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
                                onClick={() => {
                                  setHeroSection((prevState) => {
                                    const updatedHeroSection = prevState.filter(
                                      (_, i) => i !== index
                                    );
                                    return updatedHeroSection;
                                  });
                                }}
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
                        onClick={() => {
                          setHeroSection((prevState) => [
                            ...prevState,
                            { title: "", description: "", image: "" },
                          ]);
                        }}
                      >
                        Add Hero Section
                      </button>
                    </div>
                  </div>

                  {/* About Section */}
                  <div className="">
                    <h4 className="text-light fs-2 fw-semibold mb-2">
                      About Section
                    </h4>

                    <div className="row mb-4 ps-3">
                      <div className="col-md-4">
                        <label className="form-label text-light">Title</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter About Title"
                          value={aboutSection?.title}
                          onChange={(e) =>
                            setAboutSection({
                              ...aboutSection,
                              title: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label text-light">
                          Description
                        </label>
                        <textarea
                          className="form-control"
                          rows="2"
                          placeholder="Enter About Description"
                          value={aboutSection?.description}
                          onChange={(e) =>
                            setAboutSection({
                              ...aboutSection,
                              description: e.target.value,
                            })
                          }
                        ></textarea>
                      </div>
                      <div className="col-md-4">
                        {!aboutSection?.mainImage ? (
                          !aboutSection?.mainImage ? (
                            <FileUpload
                              label="Main Image"
                              fieldName={`Main Image`}
                              setFieldValue={(_fieldName, value) =>
                                setAboutSection({
                                  ...aboutSection,
                                  mainImage: value,
                                })
                              }
                            />
                          ) : (
                            <div className="d-flex align-items-center gap-3">
                              <img
                                src={
                                  typeof aboutSection?.mainImage == "string"
                                    ? aboutSection?.mainImage
                                    : URL.createObjectURL(
                                        aboutSection?.mainImage
                                      )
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
                                  setAboutSection({
                                    ...aboutSection,
                                    mainImage: "",
                                  });
                                }}
                              >
                                <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                              </button>
                            </div>
                          )
                        ) : (
                          <div className="">
                            <label
                              htmlFor="aboutSection?.mainImage"
                              className="form-label text-light"
                            >
                              Main Image
                            </label>
                            <div className="d-flex align-items-center gap-3 mt-1">
                              <img
                                src={
                                  typeof aboutSection?.mainImage == "string"
                                    ? aboutSection?.mainImage
                                    : URL.createObjectURL(
                                        aboutSection?.mainImage
                                      )
                                }
                                alt="Main Image Preview"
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
                                  setAboutSection({
                                    ...aboutSection,
                                    mainImage: null,
                                  });
                                }}
                              >
                                <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="col-md-4">
                        {!aboutSection?.subImage ? (
                          <FileUpload
                            label="Sub Image"
                            fieldName={`Sub Image`}
                            setFieldValue={(_fieldName, value) =>
                              setAboutSection({
                                ...aboutSection,
                                subImage: value,
                              })
                            }
                          />
                        ) : (
                          <div className="">
                            <label
                              htmlFor="aboutSection?.subImage"
                              className="form-label text-light"
                            >
                              Sub Image
                            </label>
                            <div className="d-flex align-items-center gap-3 mt-1">
                              <img
                                src={
                                  typeof aboutSection?.subImage == "string"
                                    ? aboutSection?.subImage
                                    : URL.createObjectURL(
                                        aboutSection?.subImage
                                      )
                                }
                                alt="Sub Image Preview"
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
                                  setAboutSection({
                                    ...aboutSection,
                                    subImage: null,
                                  });
                                }}
                              >
                                <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* topDestinationsSection Section */}
                  <div className="mt-5">
                    <h4 className="text-light fs-2 fw-semibold mb-2">
                      Top Destinations Section
                    </h4>

                    <div className="row mb-4 ps-3">
                      <div className="col-md-4">
                        <label className="form-label text-light">Title</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Destination Title"
                          value={topDestinationsSection?.title}
                          onChange={(e) =>
                            setTopDestinationsSection({
                              ...topDestinationsSection,
                              title: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label text-light">
                          Description
                        </label>
                        <textarea
                          className="form-control"
                          rows="2"
                          placeholder="Enter Destination Description"
                          value={topDestinationsSection?.description}
                          onChange={(e) =>
                            setTopDestinationsSection({
                              ...topDestinationsSection,
                              description: e.target.value,
                            })
                          }
                        ></textarea>
                      </div>
                      <div className="col-md-4">
                        <label className="form-label  text-light">
                          Select Destination
                        </label>
                        <div className="dropdown" ref={dropdownRefs[0]}>
                          <button
                            className="form-control dropdown-toggle w-100 text-start"
                            type="button"
                            onClick={() => toggleDropdown(0)}
                          >
                            {topDestinationsSection?.destinations?.length > 0
                              ? topDestinationsSection?.destinations?.length +
                                " Destinations Selected"
                              : "Select Destination"}
                          </button>
                          {openDropdown === 0 && (
                            <ul className="dropdown-menu show w-100 p-2">
                              {destinations.map((item) => (
                                <li
                                  key={item._id}
                                  className="dropdown-item text-dark"
                                >
                                  <input
                                    type="checkbox"
                                    value={item._id}
                                    checked={
                                      topDestinationsSection?.destinations
                                        ?.length > 0 &&
                                      topDestinationsSection?.destinations.includes(
                                        item._id
                                      )
                                    }
                                    onChange={() =>
                                      handleSelection(item._id, "top")
                                    }
                                    className="cursor-pointer"
                                  />
                                  <span className="ms-2 cursor-pointer text-dark">
                                    {item.name}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* exploreDestinationsSection Section */}
                  <div className="mt-5">
                    <h4 className="text-light fs-2 fw-semibold mb-2">
                      Explore Destinations Section
                    </h4>

                    <div className="row mb-4 ps-3">
                      <div className="col-md-4">
                        <label className="form-label text-light">Title</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Destination Title"
                          value={exploreDestinationsSection?.title}
                          onChange={(e) =>
                            setExploreDestinationsSection({
                              ...exploreDestinationsSection,
                              title: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label text-light">
                          Description
                        </label>
                        <textarea
                          className="form-control"
                          rows="2"
                          placeholder="Enter Destination Description"
                          value={exploreDestinationsSection?.description}
                          onChange={(e) =>
                            setExploreDestinationsSection({
                              ...exploreDestinationsSection,
                              description: e.target.value,
                            })
                          }
                        ></textarea>
                      </div>
                      <div className="col-md-4">
                        <label className="form-label  text-light">
                          Select Destination
                        </label>
                        <div className="dropdown" ref={dropdownRefs[1]}>
                          <button
                            className="form-control dropdown-toggle w-100 text-start"
                            type="button"
                            onClick={() => toggleDropdown(1)}
                          >
                            {exploreDestinationsSection?.destinations?.length >
                            0
                              ? exploreDestinationsSection?.destinations
                                  ?.length + " Destinations Selected"
                              : "Select Destination"}
                          </button>
                          {openDropdown === 1 && (
                            <ul className="dropdown-menu show w-100 p-2">
                              {destinations.map((item) => (
                                <li
                                  key={item._id}
                                  className="dropdown-item text-dark"
                                >
                                  <input
                                    type="checkbox"
                                    value={item._id}
                                    checked={
                                      exploreDestinationsSection?.destinations
                                        ?.length > 0 &&
                                      exploreDestinationsSection?.destinations.includes(
                                        item._id
                                      )
                                    }
                                    onChange={() =>
                                      handleSelection(item._id, "explore")
                                    }
                                    className="cursor-pointer"
                                  />
                                  <span className="ms-2 cursor-pointer text-dark">
                                    {item.name}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* packageDestinationsSection Section */}
                  <div className="mt-5">
                    <h4 className="text-light fs-2 fw-semibold mb-2">
                      Packages Section
                    </h4>

                    <div className="row mb-4 ps-3">
                      <div className="col-md-4">
                        <label className="form-label text-light">Title</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Package Title"
                          value={packagesSection?.title}
                          onChange={(e) =>
                            setPackagesSection({
                              ...packagesSection,
                              title: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label text-light">
                          Description
                        </label>
                        <textarea
                          className="form-control"
                          rows="2"
                          placeholder="Enter Packages Description"
                          value={packagesSection?.description}
                          onChange={(e) =>
                            setPackagesSection({
                              ...packagesSection,
                              description: e.target.value,
                            })
                          }
                        ></textarea>
                      </div>
                      <div className="col-md-4">
                        <label className="form-label  text-light">
                          Select Packages
                        </label>
                        <div className="dropdown" ref={dropdownRefs[2]}>
                          <button
                            className="form-control dropdown-toggle w-100 text-start"
                            type="button"
                            onClick={() => toggleDropdown(2)}
                          >
                            {packagesSection?.packages?.length > 0
                              ? packagesSection?.packages?.length +
                                " Packages Selected"
                              : "Select Packages"}
                          </button>
                          {openDropdown === 2 && (
                            <ul
                              className="dropdown-menu show w-100 p-2"
                              style={{
                                maxHeight: "200px",
                                overflowY: "auto",
                              }}
                            >
                              {packages.map((item) => (
                                <li
                                  key={item._id}
                                  className="dropdown-item text-dark"
                                >
                                  <input
                                    type="checkbox"
                                    value={item._id}
                                    checked={packagesSection?.packages?.includes(
                                      item._id
                                    )}
                                    onChange={() =>
                                      handleSelection(item._id, "packages")
                                    }
                                    className="cursor-pointer"
                                  />
                                  <span className="ms-2 cursor-pointer text-dark truncate-title">
                                    {item.title}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Services Section */}
                  <div className="">
                    <h4 className="text-light fs-2 fw-semibold mb-2">
                      Services Section
                    </h4>
                    {servicesSection?.length > 0 &&
                      servicesSection.map((item, index) => (
                        <div
                          key={index}
                          className="row mb-4 ps-3 align-items-start"
                        >
                          <div className="col-md-4">
                            <label className="form-label text-light">
                              Title
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Enter service Title"
                              value={item.title}
                              onChange={(e) =>
                                handleServiceSectionChange(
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
                              placeholder="Enter Service Description"
                              rows="2"
                              value={item.description}
                              onChange={(e) =>
                                handleServiceSectionChange(
                                  index,
                                  "description",
                                  e.target.value
                                )
                              }
                            ></textarea>
                          </div>
                          <div className="col-md-4">
                            {!item?.icon ? (
                              <FileUpload
                                label="Service Icon"
                                fieldName={`Service Icon ${index + 1}`}
                                setFieldValue={(fieldName, value) =>
                                  handleServiceSectionChange(
                                    index,
                                    "icon",
                                    value
                                  )
                                }
                              />
                            ) : (
                              <div className="d-flex align-items-center gap-3">
                                <img
                                  src={
                                    typeof item?.icon == "string"
                                      ? item?.icon
                                      : URL.createObjectURL(item?.icon)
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
                                    handleServiceSectionChange(
                                      index,
                                      "icon",
                                      ""
                                    );
                                  }}
                                >
                                  <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                                </button>
                              </div>
                            )}
                          </div>
                          <div className="col-md-1 mt-4 pt-3">
                            {index > 0 && (
                              <button
                                type="button"
                                className="btn btn-lg btn-danger py-3"
                                onClick={() =>
                                  setServicesSection((prevState) => {
                                    const updatedServiceSection =
                                      prevState.filter((_, i) => i !== index);
                                    return updatedServiceSection;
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
                          setServicesSection((prevState) => [
                            ...prevState,
                            { title: "", description: "", icon: "" },
                          ])
                        }
                      >
                        Add New Service
                      </button>
                    </div>
                  </div>
                </div>

                <div className="d-flex justify-content-end">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg d-flex align-items-center gap-2"
                    // disabled={loading}
                  >
                    {loading && (
                      <div
                        className="spinner-border spinner-border-sm"
                        role="status"
                        aria-hidden="true"
                      ></div>
                    )}
                    Update Settings
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
