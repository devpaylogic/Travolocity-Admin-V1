"use client";
import Link from "next/link";
import { enqueueSnackbar, SnackbarProvider } from "notistack";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation.js";
import FileUpload from "../../../../component/FileUpload.jsx";
import { APITemplate } from "../../../../component/API/Template.js";
import { AllRegions } from "../../../../component/global.js";
import CustomEditor from "../../../../component/Editor.jsx";

const Page = () => {
  const router = useRouter();
  const [region, setRegion] = useState("");
  const [loading, setLoading] = useState(false);
  const [experiences, setExperiences] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [selectedExperiences, setSelectedExperiences] = useState([]);
  const [seo, setSeo] = useState({
    seoTitle: "",
    pageTitle: "",
    seoKeywords: "",
    canonicalUrl: "",
    seoDescription: "",
  });
  const [generalFields, setGeneralFields] = useState({
    title: "Andaman",
    type: "iframe",
    slug: "andaman",
    link: "",
    pdfFile: "",
    highlightedTitle: "Tour",
    destination: "",
    location: "India",
    currency: "₹",
    href: "",
    isBest: false,
    isDeal: false,
    isFeatured: true,
    isFriendly: false,
    isFamily: false,
    image: "",
    pricing: "",
    unit: "",
    ratings: "",
    reviews: "",
    availabilityLink: "",
    enquiryLink: "",
    flight: "air India",
    leavingFrom: "Mumbai",
    leavingOn: "",
    roomDetails: {
      totalRooms: 2,
      guestLimits: 4,
    },
  });

  const [details, setDetails] = useState({
    title: "Best Deal ever",
    description: "Spend your quality time with your loved once",
  });

  const [heroSection, setHeroSection] = useState([
    {
      title: "Best trip experience",
      description: "Come and give us a chance to serve our services",
      image: "",
    },
    {
      title: "you have check once",
      description: "This will be the last moment",
      image: "",
    },
  ]);

  const [hotels, setHotels] = useState([
    {
      include: false,
      name: "Redison blue",
      address: "nashik",
      subImages: ["", "", "", "", ""],
      rooms: {
        type: "",
        refundable: false,
        breakfast: false,
        lunch: false,
        dinner: false,
      },
    },
  ]);

  const [flights, setFlights] = useState([
    {
      icon: "",
      name: "Air Inida",
      from: "Mumbai",
      to: "Andaman",
      route: "Banglore-Chennai",
    },
    {
      icon: "",
      name: "SpiceJEt",
      from: "Mumbai",
      to: "portblair",
      route: "Banglore-Chennai-Haydrabad",
    },
  ]);

  const [daysSection, setDaysSection] = useState([
    {
      image: "",
      title: "Day 1",
      description: "Day1 descripitopin",
      details: [{ type: "", description: "" }],
      lunch: false,
      dinner: false,
      breakfast: false,
    },
  ]);

  const [inclusionSection, setInclusionSection] = useState([
    {
      title: "Day 1",
      details: [{ type: "", description: "Description 1" }],
    },
  ]);

  const [glance, setGlance] = useState({
    title: "At a Glance",
    description:
      "Sound and Light Show at the Pyramids, Egyptian Museum, Pyramids & Sphinx Tour, 5 Star Nile Cruise with 3 nights full board covering major sightseeing, Hurghada Super Safari Tour and Paradise Island Tour. This tour will be your lifetime memories to explore Egypt.",
    image: "",
  });

  const [highlights, setHighlights] = useState({
    title: "Highlights",
    details: "04 Nights' Accommodation in Andaman",
  });

  const [notes, setNotes] = useState({ title: "", details: "" });
  const [terms, setTerms] = useState({ title: "", details: "" });

  const handlegeneralFieldsChange = (fieldName, value) => {
    setGeneralFields({
      ...generalFields,
      [fieldName]: value,
    });
  };

  const getAllExperiences = async () => {
    try {
      const response = await APITemplate("experience/all", "POST");
      if (response.success == true) {
        setExperiences(response.data);
      }
    } catch (error) {
      console.log(error);
    }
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

  const handleHeroSectionChange = (index, field, value) => {
    setHeroSection((prevState) => {
      const updatedHeroSection = [...prevState];
      updatedHeroSection[index][field] = value;
      return updatedHeroSection;
    });
  };

  const handleFlightsChange = (index, field, value) => {
    setFlights((prevState) => {
      const updateFlights = [...prevState];
      updateFlights[index][field] = value;
      return updateFlights;
    });
  };

  const handleHotelsChange = (index, field, value) => {
    setHotels((prevState) => {
      const updateHotels = [...prevState];
      updateHotels[index][field] = value;
      return updateHotels;
    });
  };

  const handleDaysChange = (index, field, value) => {
    setDaysSection((prevState) => {
      const updateDays = [...prevState];
      updateDays[index][field] = value;
      return updateDays;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (
      // !seo?.pageTitle ||
      // !seo?.seoTitle ||
      // !seo?.canonicalUrl ||
      !generalFields?.title ||
      // !generalFields?.highlightedTitle ||
      // !generalFields?.location ||
      !generalFields?.currency ||
      !generalFields?.pricing
      // !generalFields?.leavingFrom ||
      // !generalFields?.leavingOn ||
      // !details?.title ||
      // !details?.description
    ) {
      enqueueSnackbar(
        "Fill all fields.",
        { variant: "error" },
        { autoHideDuration: 500 }
      );
    }

    const formData = new FormData();
    formData.append("seo", JSON.stringify(seo));
    formData.append("generalFields", JSON.stringify(generalFields));
    formData.append("selectedExperiences", JSON.stringify(selectedExperiences));
    formData.append("heroSection", JSON.stringify(heroSection));
    formData.append("details", JSON.stringify(details));
    formData.append("hotels", JSON.stringify(hotels));
    formData.append("flights", JSON.stringify(flights));
    formData.append("daysSection", JSON.stringify(daysSection));
    formData.append("inclusion", JSON.stringify(inclusionSection));
    formData.append("region", region);
    formData.append("highlights", JSON.stringify(highlights));
    formData.append("glance", JSON.stringify(glance));
    formData.append("notes", JSON.stringify(notes));
    formData.append("terms", JSON.stringify(terms));
    formData.append("generalFieldsImage", generalFields.image);
    formData.append("pdfFile", generalFields.pdfFile);
    formData.append("glanceImage", glance.image);

    heroSection.map((item, index) => {
      formData.append("heroSectionImage" + index, item.image);
    });

    flights.map((item, index) => {
      formData.append("flightImage" + index, item.icon);
    });

    hotels.map((item, index) => {
      item.subImages.map((image, imgIndex) => {
        if (image && image !== "") {
          formData.append(`hotelsImage${index}_${imgIndex}`, image);
        }
      });
    });

    daysSection.map((item, index) => {
      formData.append("daysSectionImage" + index, item.image);
    });

    try {
      const response = await APITemplate(
        generalFields.type == "iframe"
          ? "package/createPackageforiframe"
          : "package/create",
        "POST",
        formData,
        {
          "content-type": "multipart/form-data",
        }
      );
      if (response.success == true) {
        setLoading(false);
        enqueueSnackbar(
          "Package added successfully!",
          { variant: "success" },
          { autoHideDuration: 500 }
        );
        setTimeout(() => {
          router.push("/package");
        }, 500);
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

  useEffect(() => {
    const createSlug = generalFields?.title.replace(/\s+/g, "-").toLowerCase();
    setGeneralFields((prev) => ({ ...prev, slug: createSlug }));
  }, [generalFields.title]);

  useEffect(() => {
    getAllDestinations();
    getAllExperiences();
  }, []);

  return (
    <div className="container">
      <SnackbarProvider />
      <div className="page-inner px-5">
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="fw-semibold text-center text-light">Create Package</h2>

          <Link href={"/package"} className="btn btn-danger text-nowrap">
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
              <div className="row gy-3 mb-3">
                <div className="fs-4 fw-medium text-white text-nowrap">
                  Links
                </div>
                <div className="col-md-6">
                  <div className="mb-4">
                    <label className="form-label text-light">
                      Package Link
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={generalFields.link}
                      onChange={(e) =>
                        handlegeneralFieldsChange("link", e.target.value)
                      }
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <FileUpload
                    label="Upload PDF File"
                    fieldName="pdfFile"
                    setFieldValue={(fieldName, value) =>
                      handlegeneralFieldsChange("pdfFile", value)
                    }
                  />
                </div>
                <div className="col-md-3">
                  <label
                    htmlFor="region"
                    className="fs-4 fw-medium text-white text-nowrap"
                  >
                    Type
                  </label>
                  <select
                    className="form-control"
                    name="type"
                    required
                    onChange={(e) =>
                      handlegeneralFieldsChange("type", e.target.value)
                    }
                  >
                    <option value="iframe">IFRAME</option>
                    <option value="self">SELF</option>
                  </select>
                </div>
              </div>
              <div className="row gy-3 mb-5 justify-content-center">
                <div className="fs-4 fw-medium text-white text-nowrap gy-5">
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

              {/* General Fields */}
              <div className="row mb-4">
                <div className="col-md-6">
                  <div className="mb-4">
                    <label className="form-label text-light">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      value={generalFields.title}
                      onChange={(e) =>
                        handlegeneralFieldsChange("title", e.target.value)
                      }
                      required
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <label htmlFor="slug" className="form-label text-light">
                    Package Slug
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="slug"
                    name="slug"
                    placeholder="Enter Package Slug"
                    required
                    value={generalFields?.slug}
                  />
                </div>
                {generalFields.type == "self" && (
                  <div className="col-md-6">
                    <div className="mb-4">
                      <label className="form-label text-light">
                        Highlighted Title
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={generalFields.highlightedTitle}
                        onChange={(e) =>
                          handlegeneralFieldsChange(
                            "highlightedTitle",
                            e.target.value
                          )
                        }
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="col-md-3">
                  <label htmlFor="region" className="form-label text-light">
                    Region
                  </label>
                  <select
                    className="form-control"
                    name="region"
                    required
                    onChange={(e) => setRegion(e.target.value)}
                  >
                    <option value="none">Select Region</option>

                    {AllRegions.map((region, index) => (
                      <option key={index} value={region}>
                        {region}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-3">
                  <label htmlFor="region" className="form-label text-light">
                    Destination
                  </label>
                  <select
                    className="form-control"
                    name="destination"
                    required
                    onChange={(e) =>
                      handlegeneralFieldsChange("destination", e.target.value)
                    }
                  >
                    <option value="none">Select Destination</option>

                    {destinations?.length > 0 &&
                      destinations.map((item, index) => {
                        // if (item.region == region) {
                        return (
                          <option key={index} value={item._id}>
                            {item.name}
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
                    <label className="form-label text-light">Pricing</label>
                    <input
                      type="text"
                      className="form-control"
                      value={generalFields.pricing}
                      onChange={(e) =>
                        handlegeneralFieldsChange("pricing", e.target.value)
                      }
                      required
                    />
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="mb-4">
                    <label className="form-label text-light">Currency</label>
                    <input
                      type="text"
                      className="form-control"
                      value={generalFields.currency}
                      onChange={(e) =>
                        handlegeneralFieldsChange("currency", e.target.value)
                      }
                      required
                    />
                  </div>
                </div>
                {generalFields.type == "self" && (
                  <div className="col-md-4">
                    <div className="mb-4">
                      <label className="form-label text-light">Unit</label>
                      <input
                        type="text"
                        className="form-control"
                        value={generalFields.unit}
                        onChange={(e) =>
                          handlegeneralFieldsChange("unit", e.target.value)
                        }
                        required
                      />
                    </div>
                  </div>
                )}

                {generalFields.type == "self" && (
                  <div className="col-md-4">
                    <div className="mb-4">
                      <label className="form-label text-light">Flight</label>
                      <input
                        type="text"
                        className="form-control"
                        value={generalFields.flight}
                        onChange={(e) =>
                          handlegeneralFieldsChange("flight", e.target.value)
                        }
                      />
                    </div>
                  </div>
                )}
                {generalFields.type == "self" && (
                  <div className="col-md-4">
                    <div className="mb-4">
                      <label className="form-label text-light">
                        Leaving From
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        value={generalFields.leavingFrom}
                        onChange={(e) =>
                          handlegeneralFieldsChange(
                            "leavingFrom",
                            e.target.value
                          )
                        }
                        required
                      />
                    </div>
                  </div>
                )}
                {generalFields.type == "self" && (
                  <div className="col-md-4">
                    <div className="mb-4">
                      <label className="form-label text-light">
                        Leaving On
                      </label>
                      <input
                        type="date"
                        className="form-control"
                        value={generalFields.leavingOn}
                        onChange={(e) =>
                          handlegeneralFieldsChange("leavingOn", e.target.value)
                        }
                        required
                      />
                    </div>
                  </div>
                )}
                <div className="col-md-4">
                  <div className="mb-4">
                    <label className="form-label text-light">Location</label>
                    <input
                      type="text"
                      className="form-control"
                      value={generalFields.location}
                      onChange={(e) =>
                        handlegeneralFieldsChange("location", e.target.value)
                      }
                      required
                    />
                  </div>
                </div>
                {generalFields.type == "self" && (
                  <div className="col-md-4">
                    <div className="mb-4">
                      <label className="form-label text-light">
                        Room Details
                      </label>
                      <div className="d-flex gap-2">
                        <input
                          type="number"
                          className="form-control"
                          value={generalFields?.roomDetails?.totalRooms}
                          placeholder="Total rooms"
                          onChange={(e) =>
                            setGeneralFields((prevState) => ({
                              ...prevState,
                              roomDetails: {
                                ...prevState.roomDetails,
                                totalRooms: e.target.value,
                              },
                            }))
                          }
                          required
                        />
                        <input
                          type="number"
                          className="form-control"
                          value={generalFields?.roomDetails?.guestLimits}
                          placeholder="Total guests"
                          onChange={(e) =>
                            setGeneralFields((prevState) => ({
                              ...prevState,
                              roomDetails: {
                                ...prevState.roomDetails,
                                guestLimits: e.target.value,
                              },
                            }))
                          }
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}
                <div className="col-md-2">
                  <label className="form-label text-light">Ratings</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Ratings"
                    value={generalFields.ratings}
                    onChange={(e) =>
                      handlegeneralFieldsChange("ratings", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="col-md-2">
                  <label className="form-label text-light">Reviews</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Reviews"
                    value={generalFields.reviews}
                    onChange={(e) =>
                      handlegeneralFieldsChange("reviews", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="col-md-4">
                  <div className="container-fluid mb-4">
                    <label className="form-label text-light">Category</label>
                    <div className="row justify-content-between align-items-center">
                      <div className="col-md-6 d-flex gap-2">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={generalFields.isBest}
                          onChange={(e) =>
                            handlegeneralFieldsChange(
                              "isBest",
                              e.target.checked
                            )
                          }
                        />
                        <label className="form-label text-light">Best</label>
                      </div>
                      <div className="col-md-6 d-flex gap-2">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={generalFields.isFeatured}
                          onChange={(e) =>
                            handlegeneralFieldsChange(
                              "isFeatured",
                              e.target.checked
                            )
                          }
                        />
                        <label className="form-label text-light">
                          Featured
                        </label>
                      </div>
                      <div className="col-md-6 d-flex gap-2">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={generalFields.isFriendly}
                          onChange={(e) =>
                            handlegeneralFieldsChange(
                              "isFriendly",
                              e.target.checked
                            )
                          }
                        />
                        <label className="form-label text-light">Friends</label>
                      </div>
                      <div className="col-md-6 d-flex gap-2">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={generalFields.isFamily}
                          onChange={(e) =>
                            handlegeneralFieldsChange(
                              "isFamily",
                              e.target.checked
                            )
                          }
                        />
                        <label className="form-label text-light">Family</label>
                      </div>
                      <div className="col-md-6 d-flex gap-2">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          checked={generalFields.isDeal}
                          onChange={(e) =>
                            handlegeneralFieldsChange(
                              "isDeal",
                              e.target.checked
                            )
                          }
                        />
                        <label className="form-label text-light">Deal</label>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-4">
                  <div className="container-fluid mb-4">
                    <label className="form-label text-light">Experiences</label>
                    <div className="row justify-content-center align-items-start">
                      {experiences &&
                        experiences.length > 0 &&
                        experiences.map((experience, index) => (
                          <div key={index} className="col-auto d-flex gap-2">
                            <input
                              type="checkbox"
                              className="form-check-input"
                              // Make sure you are checking experience._id or experience.id
                              checked={selectedExperiences.includes(
                                experience._id
                              )}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedExperiences((prev) => [
                                    ...prev,
                                    experience._id,
                                  ]);
                                } else {
                                  setSelectedExperiences((prev) =>
                                    prev.filter((id) => id !== experience._id)
                                  );
                                }
                              }}
                            />
                            <label className="form-label text-light">
                              {experience.title}
                            </label>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <FileUpload
                    label="Featured image"
                    fieldName="image"
                    setFieldValue={(fieldName, value) =>
                      handlegeneralFieldsChange("image", value)
                    }
                  />
                </div>
              </div>

              {/* Hero Section */}
              {generalFields.type == "self" && (
                <div className="my-5">
                  <h4 className="text-light fs-3 fw-semibold">Hero Section</h4>
                  {heroSection.map((item, index) => (
                    <div key={index} className="row mb-4">
                      <div className="col-md-4">
                        <label className="form-label text-light">Title</label>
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
                        <FileUpload
                          label="Hero Image"
                          fieldName={`Hero Image ${index + 1}`}
                          setFieldValue={(fieldName, value) =>
                            handleHeroSectionChange(index, "image", value)
                          }
                        />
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
                  <button
                    type="button"
                    className="btn btn-outline-light"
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
              )}

              {/* Details Section */}
              {generalFields.type == "self" && (
                <div className="my-5">
                  <hr />
                  <h4 className="text-light fs-3 fw-semibold">
                    Package Details
                  </h4>
                  <div className="row mb-4">
                    <div className="col-md-4">
                      <label className="form-label text-light">Title</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Hero Title"
                        value={details?.title}
                        onChange={(e) =>
                          setDetails((prev) => ({
                            ...prev,
                            title: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="col-md-8">
                      <label className="form-label text-light">
                        Description
                      </label>
                      <CustomEditor
                        value={details?.description}
                        onChange={(e) =>
                          setDetails((prev) => ({
                            ...prev,
                            description: e,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <h4 className="text-light">Flights</h4>
                  {flights.map((flight, index) => (
                    <div
                      key={index}
                      className="row gy-3 align-items-end mb-4 pe-3"
                    >
                      <div className="col-md-4">
                        <label className="form-label text-light">
                          Flight Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={flight.name}
                          onChange={(e) =>
                            handleFlightsChange(index, "name", e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label text-light">From</label>
                        <input
                          type="text"
                          className="form-control"
                          value={flight.from}
                          onChange={(e) =>
                            handleFlightsChange(index, "from", e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label text-light">To</label>
                        <input
                          type="text"
                          className="form-control"
                          value={flight.to}
                          onChange={(e) =>
                            handleFlightsChange(index, "to", e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label text-light">Route</label>
                        <input
                          type="text"
                          className="form-control"
                          value={flight.route}
                          onChange={(e) =>
                            handleFlightsChange(index, "route", e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <FileUpload
                          label="Flight icon"
                          fieldName={`Flight Icon ${index + 1}`}
                          setFieldValue={(fieldName, value) =>
                            handleFlightsChange(index, "icon", value)
                          }
                        />
                      </div>
                      <div className="col-md-1">
                        {index > 0 && (
                          <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() =>
                              setFlights((prevState) => {
                                const updatedFlights = prevState.filter(
                                  (_, i) => i !== index
                                );
                                return updatedFlights;
                              })
                            }
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    className="btn btn-outline-light"
                    onClick={() =>
                      setFlights((prevState) => [
                        ...prevState,
                        { name: "", from: "", to: "", route: "", icon: "" },
                      ])
                    }
                  >
                    Add Flight
                  </button>
                </div>
              )}

              {/* Glance */}
              {generalFields.type == "self" && (
                <div className="my-5">
                  <h4 className="text-light fs-3 fw-semibold">
                    Glance Section
                  </h4>
                  <div className="row mb-4">
                    <div className="col-md-4">
                      <label className="form-label text-light">Title</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Glance Title"
                        value={glance.title}
                        onChange={(e) =>
                          setGlance((prev) => ({
                            ...prev,
                            title: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label text-light">
                        Description
                      </label>
                      <textarea
                        className="form-control"
                        placeholder="Enter Glance Description"
                        rows="2"
                        value={glance.description}
                        onChange={(e) =>
                          setGlance((prev) => ({
                            ...prev,
                            description: e.target.value,
                          }))
                        }
                      ></textarea>
                    </div>
                    <div className="col-md-4">
                      <FileUpload
                        label="Glance Image"
                        fieldName={`image`}
                        setFieldValue={(fieldName, value) =>
                          setGlance((prev) => ({
                            ...prev,
                            image: value,
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Highlights */}
              {generalFields.type == "self" && (
                <div className="my-5">
                  <h4 className="text-light fs-3 fw-semibold">
                    Add Highlights
                  </h4>
                  <div className="mb-4">
                    <label className="form-label text-light">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter highlight title"
                      value={highlights.title}
                      onChange={(e) =>
                        setHighlights((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="row align-items-end mb-4">
                    <div className="col-md-10">
                      <label className="form-label text-light">
                        Description
                      </label>

                      <CustomEditor
                        value={details}
                        onChange={(e) =>
                          setHighlights((prev) => {
                            return { ...prev, details: e };
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Hotel Section */}
              {generalFields.type == "self" && (
                <div className="my-5">
                  <h4 className="text-light fs-3 fw-semibold">Hotel Section</h4>
                  {hotels.map((hotel, hotelIndex) => (
                    <div
                      key={hotelIndex}
                      className="row gy-3 align-items-center mb-4"
                    >
                      <div className="col-md-4">
                        <label className="form-label text-light">
                          Hotel Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={hotel.name}
                          onChange={(e) =>
                            handleHotelsChange(
                              hotelIndex,
                              "name",
                              e.target.value
                            )
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label text-light">
                          Hotel Address
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={hotel.address}
                          onChange={(e) =>
                            handleHotelsChange(
                              hotelIndex,
                              "address",
                              e.target.value
                            )
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label text-light">
                          Room Type
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={hotel?.rooms?.type}
                          onChange={(e) => {
                            setHotels((prevState) => {
                              const updatedHotels = [...prevState];
                              updatedHotels[hotelIndex].rooms.type =
                                e.target.value;
                              return updatedHotels;
                            });
                          }}
                        />
                      </div>

                      {/* Map through the hotel images and render FileUpload */}
                      {hotel?.subImages?.length > 0 &&
                        hotel?.subImages.map((img, imgIndex) => {
                          return (
                            <div key={imgIndex} className="col-md-4">
                              <FileUpload
                                label={`Image ${imgIndex + 1}`}
                                fieldName={`image ${imgIndex + 1}`}
                                setFieldValue={(fieldName, value) => {
                                  const updatedImages = [...hotel?.subImages];
                                  updatedImages[imgIndex] = value;
                                  const updatedHotels = [...hotels];
                                  updatedHotels[hotelIndex].subImages =
                                    updatedImages;
                                  setHotels(updatedHotels);
                                }}
                              />
                            </div>
                          );
                        })}

                      <div className="col-md-4 text-center">
                        {hotelIndex > 0 && (
                          <button
                            type="button"
                            className="btn btn-lg mt-4 btn-danger w-100 px-4"
                            onClick={() =>
                              setHotels((prevState) => {
                                const updatedHotels = prevState.filter(
                                  (_, i) => i !== hotelIndex
                                );
                                return updatedHotels;
                              })
                            }
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    className="btn btn-outline-light"
                    onClick={() =>
                      setHotels((prevState) => [
                        ...prevState,
                        {
                          include: false,
                          name: "",
                          address: "",
                          subImages: ["", "", "", "", ""],
                          rooms: {
                            type: "",
                            refundable: false,
                            breakfast: false,
                            lunch: false,
                            dinner: false,
                          },
                        },
                      ])
                    }
                  >
                    Add Hotel
                  </button>
                </div>
              )}

              {/* Days Section */}
              {generalFields.type == "self" && (
                <div className="my-5">
                  <h4 className="text-light fs-3 fw-semibold">Days Section</h4>
                  {daysSection.map((day, dayIndex) => (
                    <div key={dayIndex} className="row gy-4 mb-4">
                      <div className="col-md-4">
                        <label className="form-label text-light">
                          Day Title
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={day.title}
                          onChange={(e) =>
                            handleDaysChange(dayIndex, "title", e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-8">
                        <label className="form-label text-light">
                          Day Description
                        </label>
                        <textarea
                          className="form-control"
                          rows="1"
                          value={day.description}
                          onChange={(e) =>
                            handleDaysChange(
                              dayIndex,
                              "description",
                              e.target.value
                            )
                          }
                        ></textarea>
                      </div>
                      <div className="col-md-4">
                        <div className="container-fluid mb-4">
                          <label className="form-label text-light">
                            Availbale Meals
                          </label>
                          <div className="row justify-content-between align-items-center">
                            <div className="col-md-6 d-flex gap-2">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                checked={day.breakfast}
                                onChange={(e) =>
                                  handleDaysChange(
                                    dayIndex,
                                    "breakfast",
                                    e.target.checked
                                  )
                                }
                              />
                              <label className="form-label text-light">
                                Breakfast
                              </label>
                            </div>
                            <div className="col-md-6 d-flex gap-2">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                checked={day.lunch}
                                onChange={(e) =>
                                  handleDaysChange(
                                    dayIndex,
                                    "lunch",
                                    e.target.checked
                                  )
                                }
                              />
                              <label className="form-label text-light">
                                Lunch
                              </label>
                            </div>
                            <div className="col-md-6 d-flex gap-2">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                checked={day.dinner}
                                onChange={(e) =>
                                  handleDaysChange(
                                    dayIndex,
                                    "dinner",
                                    e.target.checked
                                  )
                                }
                              />
                              <label className="form-label text-light">
                                Dinner
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <FileUpload
                          label="Featured image"
                          fieldName="image"
                          setFieldValue={(fieldName, value) =>
                            handleDaysChange(dayIndex, "image", value)
                          }
                        />
                      </div>
                      <div className="col-md-12 mt-4 px-5">
                        <div className="d-flex gap-4 align-items-start">
                          <h5>Sections</h5>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-light"
                            onClick={() =>
                              setDaysSection((prevState) => {
                                const updatedDaysSection = [...prevState];
                                updatedDaysSection[dayIndex].details = [
                                  ...updatedDaysSection[dayIndex].details,
                                  { type: "", description: "" },
                                ];

                                return updatedDaysSection;
                              })
                            }
                          >
                            Add section
                          </button>
                        </div>
                        {day.details.map((detail, detailIndex) => (
                          <div className=" " key={detailIndex}>
                            <div className="row">
                              <div className="col-md-3">
                                <label
                                  htmlFor="region"
                                  className="form-label text-light"
                                >
                                  Type
                                </label>
                                <select
                                  className="form-control"
                                  name="type"
                                  onChange={(e) =>
                                    setDaysSection((prevState) => {
                                      const updatedDaysSection = [...prevState];
                                      updatedDaysSection[dayIndex].details[
                                        detailIndex
                                      ].type = e.target.value;
                                      return updatedDaysSection;
                                    })
                                  }
                                >
                                  <option value="none">Select Type</option>
                                  <option value="transport">Transport</option>
                                  <option value="stay">Stay</option>
                                  <option value="daySpent">Day spent</option>
                                </select>
                              </div>
                              <div className="col-md-6">
                                <label className="form-label text-light">
                                  Description
                                </label>
                                <textarea
                                  className="form-control"
                                  rows="1"
                                  value={detail.description}
                                  onChange={(e) =>
                                    setDaysSection((prevState) => {
                                      const updatedDaysSection = [...prevState];
                                      updatedDaysSection[dayIndex].details[
                                        detailIndex
                                      ].description = e.target.value;
                                      return updatedDaysSection;
                                    })
                                  }
                                ></textarea>
                              </div>
                              <div className="col-md-3 text-center">
                                {detailIndex > 0 && (
                                  <button
                                    type="button"
                                    className="btn btn-lg mt-4 btn-danger w-100 px-4"
                                    onClick={() =>
                                      setDaysSection((prevState) => {
                                        const updatedDaysSection = [
                                          ...prevState,
                                        ];
                                        updatedDaysSection[
                                          dayIndex
                                        ].details.splice(detailIndex, 1);

                                        return updatedDaysSection;
                                      })
                                    }
                                  >
                                    Remove
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="col-md-1">
                        {dayIndex > 0 && (
                          <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() =>
                              setDaysSection((prevState) => {
                                const updatedDays = prevState.filter(
                                  (_, i) => i !== dayIndex
                                );
                                return updatedDays;
                              })
                            }
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    className="btn btn-outline-light"
                    onClick={() =>
                      setDaysSection((prevState) => [
                        ...prevState,
                        {
                          image: "",
                          title: "",
                          description: "",
                          details: [{ type: "", description: "" }],
                          lunch: false,
                          dinner: false,
                          breakfast: false,
                        },
                      ])
                    }
                  >
                    Add Day
                  </button>
                </div>
              )}

              {/* Inclusion */}
              {generalFields.type == "self" && (
                <div className="my-5">
                  <h4 className="text-light fs-3 fw-semibold">
                    Inclusion Section
                  </h4>
                  {inclusionSection.map((inc, incIndex) => (
                    <div key={incIndex} className="row gy-4 mb-4">
                      <div className="col-md-4">
                        <label className="form-label text-light">
                          Inclusion Title
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          value={inc.title}
                          onChange={(e) =>
                            setInclusionSection((prevState) =>
                              prevState.map((item, index) =>
                                index === incIndex
                                  ? { ...item, title: e.target.value } // Update the title of the current section
                                  : item
                              )
                            )
                          }
                        />
                      </div>

                      <div className="col-md-12 mt-4 px-5">
                        <div className="d-flex gap-4 align-items-start">
                          <h5>Sections</h5>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-light"
                            onClick={() =>
                              setInclusionSection((prevState) => {
                                const updatedInclusionSection = [...prevState];
                                updatedInclusionSection[incIndex].details.push({
                                  type: "",
                                  description: "",
                                });
                                return updatedInclusionSection;
                              })
                            }
                          >
                            Add section
                          </button>
                        </div>

                        {inc.details.map((detail, detailIndex) => (
                          <div key={detailIndex}>
                            <div className="row">
                              <div className="col-md-3">
                                <label
                                  htmlFor="region"
                                  className="form-label text-light"
                                >
                                  Type
                                </label>
                                <select
                                  className="form-control"
                                  name="type"
                                  value={detail.type}
                                  onChange={(e) =>
                                    setInclusionSection((prevState) => {
                                      const updatedInclusionSection = [
                                        ...prevState,
                                      ];
                                      updatedInclusionSection[incIndex].details[
                                        detailIndex
                                      ].type = e.target.value;
                                      return updatedInclusionSection;
                                    })
                                  }
                                >
                                  <option value="none">Select Type</option>
                                  <option value="transport">Transport</option>
                                  <option value="stay">Stay</option>
                                  <option value="daySpent">Day spent</option>
                                </select>
                              </div>
                              <div className="col-md-6">
                                <label className="form-label text-light">
                                  Description
                                </label>
                                <textarea
                                  className="form-control"
                                  rows="1"
                                  value={detail.description}
                                  onChange={(e) =>
                                    setInclusionSection((prevState) => {
                                      const updatedInclusionSection = [
                                        ...prevState,
                                      ];
                                      updatedInclusionSection[incIndex].details[
                                        detailIndex
                                      ].description = e.target.value;
                                      return updatedInclusionSection;
                                    })
                                  }
                                ></textarea>
                              </div>
                              <div className="col-md-3 text-center">
                                {detailIndex > 0 && (
                                  <button
                                    type="button"
                                    className="btn btn-lg mt-4 btn-danger w-100 px-4"
                                    onClick={() =>
                                      setInclusionSection((prevState) => {
                                        const updatedInclusionSection = [
                                          ...prevState,
                                        ];
                                        updatedInclusionSection[
                                          incIndex
                                        ].details.splice(detailIndex, 1);
                                        return updatedInclusionSection;
                                      })
                                    }
                                  >
                                    Remove
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="col-md-1">
                        {inclusionSection.length > 1 && (
                          <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() =>
                              setInclusionSection((prevState) =>
                                prevState.filter(
                                  (_, index) => index !== incIndex
                                )
                              )
                            }
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  ))}

                  <button
                    type="button"
                    className="btn btn-outline-light"
                    onClick={() =>
                      setInclusionSection((prevState) => [
                        ...prevState,
                        {
                          title: "",
                          details: [{ type: "", description: "" }],
                        },
                      ])
                    }
                  >
                    Add Inclusion
                  </button>
                </div>
              )}

              {/* Notes */}
              {generalFields.type == "self" && (
                <div className="my-5">
                  <h4 className="text-light fs-3 fw-semibold">Add Notes</h4>
                  <div className="mb-4">
                    <label className="form-label text-light">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Notes Title"
                      value={notes.title}
                      onChange={(e) =>
                        setNotes((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="row align-items-end mb-4">
                    <div className="col-md-10">
                      <label className="form-label text-light">
                        Description
                      </label>

                      <CustomEditor
                        value={details}
                        onChange={(e) =>
                          setNotes((prev) => {
                            return { ...prev, details: e };
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              )}
              {/* terms */}
              {generalFields.type == "self" && (
                <div className="my-5">
                  <h4 className="text-light fs-3 fw-semibold">Add Terms</h4>
                  <div className="mb-4">
                    <label className="form-label text-light">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Term title"
                      value={terms.title}
                      onChange={(e) =>
                        setTerms((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                    />
                  </div>
                  {/* {terms?.details.map((detail, index) => ( */}
                  <div className="row align-items-end mb-4">
                    <div className="col-md-10">
                      <label className="form-label text-light">
                        Description
                      </label>

                      <CustomEditor
                        value={details}
                        onChange={(e) =>
                          setTerms((prev) => {
                            return { ...prev, details: e };
                          })
                        }
                      />

                      {/* <textarea
                        className="form-control"
                        placeholder="Enter term"
                        rows="1"
                        value={detail}
                        onChange={(e) =>
                          setTerms((prev) => {
                            const updatedDetails = [...prev.details];
                            updatedDetails[index] = e.target.value;
                            return { ...prev, details: updatedDetails };
                          })
                        }
                        
                      ></textarea> */}
                    </div>
                    {/* <div className="col-md-2">
                      {index > 0 && (
                        <button
                          type="button"
                          className="btn btn-danger w-100"
                          onClick={() =>
                            setTerms((prevState) => {
                              const updatedDetails = prevState.details.filter(
                                (_, i) => i !== index
                              );
                              return { ...prevState, details: updatedDetails };
                            })
                          }
                        >
                          Remove
                        </button>
                      )}
                    </div> */}
                  </div>
                  {/* <button
                  type="button"
                  className="btn btn-outline-light"
                  onClick={() =>
                    setTerms((prevState) => ({
                      ...prevState,
                      details: [...prevState.details, ""],
                    }))
                  }
                >
                  Add new term
                </button> */}
                </div>
              )}

              {/* Submit Button */}
              <div className="mb-4 text-end">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading && (
                    <div
                      className="spinner-border spinner-border-sm ms-2 "
                      role="status"
                      aria-hidden="true"
                    ></div>
                  )}
                  Save Package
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
