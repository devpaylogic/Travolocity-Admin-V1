"use client";
import Link from "next/link";
import { enqueueSnackbar, SnackbarProvider } from "notistack";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation.js";
import FileUpload from "../../../../../component/FileUpload.jsx";
import { APITemplate } from "../../../../../component/API/Template.js";
import { AllRegions } from "../../../../../component/global.js";
import CustomEditor from "../../../../../component/Editor.jsx";

const Page = ({ params }) => {
  const { id } = params;
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [experiences, setExperiences] = useState([]);
  const [region, setRegion] = useState();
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
    region: "",
    title: "",
    type: "",
    slug: "",
    link: "",
    pdfFile: "",
    highlightedTitle: "",
    destination: "",
    location: "",
    currency: "",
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
    flight: "",
    leavingFrom: "",
    leavingOn: "",
    roomDetails: {
      totalRooms: "",
      guestLimits: "",
    },
  });

  const [details, setDetails] = useState({
    title: "",
    description: "",
  });

  const [heroSection, setHeroSection] = useState([
    {
      title: "",
      description: "",
      image: "",
    },
    {
      title: "",
      description: "",
      image: "",
    },
  ]);

  const [hotels, setHotels] = useState([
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
  ]);

  const [flights, setFlights] = useState([
    {
      icon: "",
      name: "",
      from: "",
      to: "",
      route: "",
    },
    {
      icon: "",
      name: "",
      from: "",
      to: "",
      route: "",
    },
  ]);

  const [daysSection, setDaysSection] = useState([
    {
      image: "",
      title: "",
      description: "",
      details: [{ type: "", description: "" }],
      lunch: false,
      dinner: false,
      breakfast: false,
    },
  ]);

  const [inclusionSection, setInclusionSection] = useState([
    {
      title: "",
      details: [{ type: "", description: "" }],
    },
  ]);

  const [glance, setGlance] = useState({
    title: "",
    description: "",
    image: "",
  });

  const [highlights, setHighlights] = useState({
    title: "",
    details: "",
  });

  const [notes, setNotes] = useState({ title: "", details: "" });
  const [terms, setTerms] = useState({ title: "", details: "" });

  useEffect(() => {
    const fetchData = async () => {
      if (id) {
        try {
          const response = await APITemplate(`package/${id}`, "GET");
          if (response.data?.seo) {
            setSeo(response.data?.seo);
          }
          setGeneralFields({
            region: response?.data?.region,
            title: response?.data?.title,
            type: response?.data?.type,
            slug: response?.data?.slug,
            link: response?.data?.link,
            pdfFile: response?.data?.pdfFile,
            highlightedTitle: response?.data?.highlightedTitle,
            destination: response?.data?.destination,
            location: response?.data?.location,
            currency: response?.data?.currency,
            href: response?.data?.href,
            isBest: response?.data?.isBest,
            isDeal: response?.data?.isDeal,
            isFeatured: response?.data?.isFeatured,
            isFriendly: response?.data?.isFriendly,
            isFamily: response?.data?.isFamily,
            image: response?.data?.image,
            pricing: response?.data?.pricing,
            unit: response?.data?.unit,
            ratings: response?.data?.ratings,
            reviews: response?.data?.reviews,
            availabilityLink: response?.data?.availabilityLink,
            enquiryLink: response?.data?.enquiryLink,
            flight: response?.data?.flight,
            leavingFrom: response?.data?.leavingFrom,
            leavingOn: response?.data?.leavingOn,
            roomDetails: {
              totalRooms: response?.data?.roomDetails?.totalRooms,
              guestLimits: response?.data?.roomDetails?.guestLimits,
            },
          });
          setDetails({
            title: response?.data?.details?.title,
            description: response?.data?.details?.description,
            IncludedTitle: response?.data?.details?.IncludedTitle,
            IncludedDescription: response?.data?.details?.IncludedDescription,
          });
          setHeroSection(response?.data?.details?.heroSection);
          setHotels(response?.data?.details?.hotels);
          setFlights(response?.data?.details?.flights);
          setDaysSection(response?.data?.details?.daysSection);
          setInclusionSection(response?.data?.details?.inclusionSection);
          setGlance(response?.data?.details?.glanceSection);
          setHighlights(response?.data?.details?.highlightsSection);
          setNotes(response?.data?.details?.notesSection);
          setTerms(response?.data?.details?.termsSection);
          setSelectedExperiences(response?.data?.experiences);
        } catch (error) {
          console.error("Error fetching packages:", error);
        }
      }
    };

    fetchData();
  }, [id]);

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
      !generalFields?.location ||
      !generalFields?.currency ||
      !generalFields?.pricing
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
    if (generalFields.image) {
      formData.append("generalFieldsImage", generalFields?.image);
    }
    formData.append("pdfFile", generalFields?.pdfFile);
    formData.append("glanceImage", glance?.image);

    heroSection.map((item, index) => {
      formData.append("heroSectionImage" + index, item.image);
    });

    flights.map((item, index) => {
      formData.append("flightImage" + index, item.icon);
    });

    hotels?.length > 0 &&
      hotels.map((item, index) => {
        item?.subImages?.length > 0 &&
          item.subImages.map((image, imgIndex) => {
            if (image && image !== "") {
              formData.append(`hotelsImage${index}_${imgIndex}`, image);
            }
          });
      });

    daysSection?.length > 0 &&
      daysSection.map((item, index) => {
        formData.append("daysSectionImage" + index, item.image);
      });

    try {
      const response = await APITemplate(
        generalFields.type == "iframe"
          ? `package/updatePackageIframe/${id}`
          : `package/${id}`,
        "PUT",
        formData,
        {
          "content-type": "multipart/form-data",
        }
      );
      if (response.success == true) {
        setLoading(false);
        enqueueSnackbar(
          "Package updated successfully!",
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
    const createSlug =
      generalFields?.title &&
      generalFields?.title.replace(/\s+/g, "-").toLowerCase();
    setGeneralFields((prev) => ({ ...prev, slug: createSlug }));
  }, [generalFields.title]);

  useEffect(() => {
    getAllDestinations();
    getAllExperiences();
  }, []);

  useEffect(() => {
    console.log(selectedExperiences);
  }, [selectedExperiences]);

  return (
    <div className="container">
      <SnackbarProvider />
      <div className="page-inner px-5">
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="fw-semibold text-center text-light">Update Package</h2>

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
              <div className="row gy-3 mb-5">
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
                  {!generalFields?.pdfFile ? (
                    <FileUpload
                      label="Upload PDF File"
                      fieldName="pdfFile"
                      setFieldValue={(fieldName, value) =>
                        handlegeneralFieldsChange("pdfFile", value)
                      }
                    />
                  ) : (
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={
                          typeof generalFields?.pdfFile == "string"
                            ? generalFields?.pdfFile
                            : URL.createObjectURL(generalFields?.pdfFile)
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
                          handlegeneralFieldsChange("pdfFile", "");
                        }}
                      >
                        <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                      </button>
                    </div>
                  )}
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
                    value={generalFields?.type}
                    onChange={(e) => {
                      console.log(e.target.value);
                      handlegeneralFieldsChange("type", e.target.value);
                    }}
                  >
                    <option value="iframe">IFRAME</option>
                    <option value="self">SELF</option>
                  </select>
                </div>
              </div>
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
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                  >
                    <option value="none">Select Destination</option>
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
                    value={generalFields?.destination}
                    onChange={(e) =>
                      handlegeneralFieldsChange("destination", e.target.value)
                    }
                  >
                    <option value="none">Select Destination</option>

                    {destinations &&
                      destinations.length > 0 &&
                      destinations.map((item, index) => {
                        return (
                          <option key={index} value={item._id}>
                            {item.name}
                          </option>
                        );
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
                        value={
                          generalFields?.leavingOn &&
                          new Date(generalFields?.leavingOn)
                            .toISOString()
                            .split("T")[0]
                        }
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
                <div className="col-md-4">
                  <div className="container-fluid mb-4">
                    <label className="form-label text-light">Experience</label>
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
                  {!generalFields?.image ? (
                    <FileUpload
                      label="Experience Image"
                      fieldName={`image`}
                      setFieldValue={(fieldName, value) =>
                        handlegeneralFieldsChange("image", value)
                      }
                    />
                  ) : (
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={
                          typeof generalFields?.image == "string"
                            ? generalFields?.image
                            : URL.createObjectURL(generalFields?.image)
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
                          handlegeneralFieldsChange("image", "");
                        }}
                      >
                        <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Hero Section */}
              {generalFields.type == "self" && (
                <div className="my-5">
                  <h4 className="text-light fs-3 fw-semibold">Hero Section</h4>
                  {heroSection?.length > 0 &&
                    heroSection.map((item, index) => (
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
                  <h4 className="text-light fs-3 mt-5 fw-semibold">
                    Included in the price
                  </h4>
                  <div className="row mb-4">
                    <div className="col-md-4">
                      <label className="form-label text-light">Title</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Hero Title"
                        value={details?.IncludedTitle}
                        onChange={(e) =>
                          setDetails((prev) => ({
                            ...prev,
                            IncludedTitle: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="col-md-8">
                      <label className="form-label text-light">
                        Description
                      </label>
                      <CustomEditor
                        value={details?.IncludedDescription}
                        onChange={(e) =>
                          setDetails((prev) => ({
                            ...prev,
                            IncludedDescription: e,
                          }))
                        }
                      />
                    </div>
                  </div>
                  <hr className="mt-5" />
                  <h4 className="text-light mt-5 fs-3 fw-semibold">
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
                  {flights?.length > 0 &&
                    flights.map((flight, index) => (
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
                              handleFlightsChange(
                                index,
                                "route",
                                e.target.value
                              )
                            }
                          />
                        </div>
                        <div className="col-md-4">
                          {!flight?.icon ? (
                            <FileUpload
                              label="Flight icon"
                              fieldName={`Flight Icon ${index + 1}`}
                              setFieldValue={(fieldName, value) =>
                                handleFlightsChange(index, "icon", value)
                              }
                            />
                          ) : (
                            <div className="d-flex align-items-center gap-3">
                              <img
                                src={
                                  typeof flight?.icon == "string"
                                    ? flight?.icon
                                    : URL.createObjectURL(flight?.icon)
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
                                  handleFlightsChange(index, "icon", "");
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
                        value={glance?.title}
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
                        value={glance?.description}
                        onChange={(e) =>
                          setGlance((prev) => ({
                            ...prev,
                            description: e.target.value,
                          }))
                        }
                      ></textarea>
                    </div>
                    <div className="col-md-4">
                      {!glance?.image ? (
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
                      ) : (
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={
                              typeof glance?.image == "string"
                                ? glance?.image
                                : URL.createObjectURL(glance?.image)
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
                              setGlance({
                                ...glance,
                                image: "",
                              });
                            }}
                          >
                            <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                          </button>
                        </div>
                      )}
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
                      value={highlights?.title}
                      onChange={(e) =>
                        setHighlights((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="row align-items-end  mb-4">
                    <div className="col-md-10">
                      <label className="form-label text-light">
                        Description
                      </label>

                      <CustomEditor
                        value={highlights.details}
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
                  {hotels?.length > 0 &&
                    hotels.map((hotel, hotelIndex) => (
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
                            value={hotel?.name}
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
                            value={hotel?.address}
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
                          hotel?.subImages.map((image, imgIndex) => {
                            return (
                              <div key={imgIndex} className="col-md-4">
                                {!image ? (
                                  <FileUpload
                                    label={`Image ${imgIndex + 1}`}
                                    fieldName={`image ${imgIndex + 1}`}
                                    setFieldValue={(fieldName, value) => {
                                      const updatedImages = [
                                        ...hotel?.subImages,
                                      ];
                                      updatedImages[imgIndex] = value;
                                      const updatedHotels = [...hotels];
                                      updatedHotels[hotelIndex].subImages =
                                        updatedImages;
                                      setHotels(updatedHotels);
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
                                          ...hotel?.subImages,
                                        ];
                                        updatedImages[imgIndex] = "";
                                        const updatedHotels = [...hotels];
                                        updatedHotels[hotelIndex].subImages =
                                          updatedImages;
                                        setHotels(updatedHotels);
                                      }}
                                    >
                                      <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                                    </button>
                                  </div>
                                )}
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
                  {daysSection?.length > 0 &&
                    daysSection.map((day, dayIndex) => (
                      <div key={dayIndex} className="row gy-4 mb-4">
                        <div className="col-md-4">
                          <label className="form-label text-light">
                            Day Title
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            value={day?.title}
                            onChange={(e) =>
                              handleDaysChange(
                                dayIndex,
                                "title",
                                e.target.value
                              )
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
                            value={day?.description}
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
                                  checked={day?.breakfast}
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
                                  checked={day?.lunch}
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
                                  checked={day?.dinner}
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
                          {!day?.image ? (
                            <FileUpload
                              label="Featured image"
                              fieldName="image"
                              setFieldValue={(fieldName, value) =>
                                handleDaysChange(dayIndex, "image", value)
                              }
                            />
                          ) : (
                            <div className="d-flex align-items-center gap-3">
                              <img
                                src={
                                  typeof day?.image == "string"
                                    ? day?.image
                                    : URL.createObjectURL(day?.image)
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
                                  handleDaysChange(dayIndex, "image", "");
                                }}
                              >
                                <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                              </button>
                            </div>
                          )}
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
                          {day.details.length > 0 &&
                            day.details.map((detail, detailIndex) => (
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
                                      value={detail?.type}
                                      onChange={(e) =>
                                        setDaysSection((prevState) => {
                                          const updatedDaysSection = [
                                            ...prevState,
                                          ];
                                          updatedDaysSection[dayIndex].details[
                                            detailIndex
                                          ].type = e.target.value;
                                          return updatedDaysSection;
                                        })
                                      }
                                    >
                                      <option value="none">Select Type</option>
                                      <option value="transport">
                                        Transport
                                      </option>
                                      <option value="stay">Stay</option>
                                      <option value="daySpent">
                                        Day spent
                                      </option>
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
                                          const updatedDaysSection = [
                                            ...prevState,
                                          ];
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
                  {inclusionSection?.length > 0 &&
                    inclusionSection.map((inc, incIndex) => (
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
                                  const updatedInclusionSection = [
                                    ...prevState,
                                  ];
                                  updatedInclusionSection[
                                    incIndex
                                  ].details.push({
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
                                        updatedInclusionSection[
                                          incIndex
                                        ].details[detailIndex].type =
                                          e.target.value;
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
                                        updatedInclusionSection[
                                          incIndex
                                        ].details[detailIndex].description =
                                          e.target.value;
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
                      value={notes?.title}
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
                        value={notes.details}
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
                      value={terms?.title}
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
                        value={terms.details}
                        onChange={(e) =>
                          setTerms((prev) => {
                            return { ...prev, details: e };
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="mb-4 d-flex justify-content-end">
                <button
                  type="submit"
                  className="btn btn-primary d-flex align-items-center"
                  disabled={loading}
                >
                  {loading && (
                    <div
                      className="spinner-border spinner-border-sm me-2 "
                      role="status"
                      aria-hidden="true"
                    ></div>
                  )}
                  Update Package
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
