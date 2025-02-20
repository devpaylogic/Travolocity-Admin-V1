"use client";
import Link from "next/link";
import { enqueueSnackbar, SnackbarProvider } from "notistack";
import { useEffect, useState } from "react";
import FileUpload from "../../../../../component/FileUpload.jsx";
import { APITemplate } from "../../../../../component/API/Template.js";
import { AllRegions } from "../../../../../component/global.js";
import CustomEditor from "../../../../../component/Editor.jsx";
import { useRouter } from "next/navigation.js";

const Page = ({ params }) => {
  const { id } = params;
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [experiences, setExperiences] = useState([]);
  const [selectedExperiences, setSelectedExperiences] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState("");

  const [destinationData, setDestinationData] = useState({
    slug: "andaman",
    name: "Andaman",
    region: "India",
    image: "",
    pricing: "",
    currency: "₹",
    unit: "per person",
    rating: "",
    heroSection: [
      {
        image: "",
        title: "Its the new hero",
        description: "What you wanna tell you ? is there any msg?",
      },
      {
        image: "",
        title: "Natujre is calling to you",
        description: "Be the one of the gratest one whos gonna ",
      },
      { image: "", title: "", description: "" },
    ],
    aboutSection: {
      title: "About the trip",
      subImages: ["", "", "", "", "", "", ""],
      description: "",
    },
  });

  useEffect(() => {
    const fetchData = async () => {
      if (id) {
        try {
          const response = await APITemplate(`destination/${id}`, "GET");
          console.log("Fetched destination:", response.data);
          setDestinationData({
            name: response?.data?.name,
            slug: response?.data?.slug,
            pricing: response?.data?.pricing,
            currency: response?.data?.currency,
            unit: response?.data?.unit,
            rating: response?.data?.rating,
            region: response?.data?.region,
            image: response?.data?.image,
            heroSection: response?.data?.heroSection,
            aboutSection: response?.data?.aboutSection,
          });
          setSelectedExperiences(response?.data?.experiences);
          setSelectedTemplate(response?.data?.template);
        } catch (error) {
          console.error("Error fetching packages:", error);
        }
      }
    };

    fetchData();
  }, [id]);

  const getAllExperiences = async () => {
    try {
      const response = await APITemplate("experience/all", "POST");
      if (response.success == true) {
        console.log(response.data);
        setExperiences(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("template", selectedTemplate);
    formData.append("destinationData", JSON.stringify(destinationData));
    formData.append("selectedExperiences", JSON.stringify(selectedExperiences));
    formData.append("destinationImage", destinationData.image);

    destinationData?.heroSection.map((item, index) => {
      if (item.image) {
        formData.append(`heroSectionImage${index}`, item.image);
      }
    });

    destinationData?.aboutSection?.subImages.map((item, index) => {
      if (item && item !== "") {
        formData.append(`aboutSectionImage${index}`, item);
      }
    });

    try {
      const response = await APITemplate(`destination/${id}`, "PUT", formData, {
        "content-type": "multipart/form-data",
      });
      if (response.success == true) {
        setLoading(false);
        enqueueSnackbar(
          "Added successfully",
          { variant: "success" },
          { autoHideDuration: 500 }
        );
        setTimeout(() => {
          router.push("/destination");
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

  useEffect(() => {
    const createSlug = destinationData?.name.replace(/\s+/g, "-").toLowerCase();
    setDestinationData((prev) => ({ ...prev, slug: createSlug }));
    getAllExperiences();
  }, [destinationData.name]);

  return (
    <div className="container ">
      <SnackbarProvider />
      <div className="page-inner px-5">
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="fw-semibold text-center text-light">
            Create Destination
          </h2>

          <Link href={"/destination"} className="btn btn-danger text-nowrap">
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
                <div className="col-md-4">
                  <label htmlFor="name" className="form-label text-light">
                    Destination Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    placeholder="Enter Destination Name"
                    required
                    value={destinationData?.name}
                    onChange={(e) =>
                      setDestinationData({
                        ...destinationData,
                        name: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="col-md-4">
                  <label htmlFor="slug" className="form-label text-light">
                    Destination Slug
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="slug"
                    name="slug"
                    placeholder="Enter Destination Slug"
                    required
                    value={destinationData?.slug}
                    readOnly
                  />
                </div>

                <div className="col-md-4">
                  <label htmlFor="region" className="form-label text-light">
                    Region
                  </label>
                  <select
                    className="form-control"
                    id="region"
                    name="region"
                    required
                    value={destinationData?.region}
                    onChange={(e) =>
                      setDestinationData({
                        ...destinationData,
                        region: e.target.value,
                      })
                    }
                  >
                    <option value="none">Select Region</option>
                    {AllRegions.map((region, index) => (
                      <option key={index} value={region}>
                        {region}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-4">
                  <label className="form-label text-light">Pricing</label>
                  <input
                    type="text"
                    className="form-control"
                    value={destinationData.pricing}
                    onChange={(e) =>
                      setDestinationData({
                        ...destinationData,
                        pricing: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label text-light">Currency</label>
                  <input
                    type="text"
                    className="form-control"
                    value={destinationData.currency}
                    onChange={(e) =>
                      setDestinationData({
                        ...destinationData,
                        currency: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label text-light">Unit</label>
                  <input
                    type="text"
                    className="form-control"
                    value={destinationData.unit}
                    onChange={(e) =>
                      setDestinationData({
                        ...destinationData,
                        unit: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                <div className="col-md-4">
                  {!destinationData?.image ? (
                    <FileUpload
                      label="Experience Image"
                      fieldName={`image`}
                      setFieldValue={(fieldName, value) =>
                        setDestinationData({
                          ...destinationData,
                          image: value,
                        })
                      }
                    />
                  ) : (
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={
                          typeof destinationData?.image == "string"
                            ? destinationData?.image
                            : URL.createObjectURL(destinationData?.image)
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
                          setDestinationData({
                            ...destinationData,
                            image: "",
                          });
                        }}
                      >
                        <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                      </button>
                    </div>
                  )}
                </div>
                <div className="col-md-4">
                  <div className="container-fluid mb-4">
                    <label className="form-label text-light">Experiences</label>
                    <div className="row justify-content-center align-items-start">
                      {experiences &&
                        experiences.length > 0 &&
                        experiences.map((exp, index) => (
                          <div key={index} className="col-auto d-flex gap-2">
                            <input
                              type="checkbox"
                              className="form-check-input"
                              checked={selectedExperiences.includes(exp._id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedExperiences((prev) => [
                                    ...prev,
                                    exp._id,
                                  ]);
                                } else {
                                  setSelectedExperiences((prev) =>
                                    prev.filter((id) => id !== exp._id)
                                  );
                                }
                              }}
                            />
                            <label className="form-label text-light">
                              {exp.title}
                            </label>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="mb-1">
                    <label className="form-label">Select Template</label>
                    <select
                      className="form-select "
                      onChange={(e) => setSelectedTemplate(e.target.value)}
                      value={selectedTemplate}
                    >
                      <option value={"none"}>Select Template</option>
                      <option value={"template_1"}>Template 1</option>
                      <option value={"template_2"}>Template 2</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Hero Section */}
              <div className="my-5">
                <h4 className="text-light">Hero Section</h4>
                {destinationData?.heroSection?.length > 0 &&
                  destinationData?.heroSection.map((item, index) => (
                    <div key={index} className="row mb-4">
                      <div className="col-md-4">
                        <label className="form-label text-light">Title</label>
                        <input
                          type="text"
                          className="form-control"
                          name={`title ${index + 1}`}
                          placeholder="Enter Hero Title"
                          required
                          value={item.title}
                          onChange={(e) => {
                            const updatedHeroSection = [
                              ...destinationData.heroSection,
                            ]; // Copy the current heroSection array
                            updatedHeroSection[index].title = e.target.value; // Update the title at the specific index

                            setDestinationData({
                              ...destinationData,
                              heroSection: updatedHeroSection, // Update the heroSection in the destinationData
                            });
                          }}
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label text-light">
                          Description
                        </label>
                        <textarea
                          className="form-control"
                          name={`description ${index + 1}`}
                          placeholder="Enter Hero Description"
                          rows="2"
                          required
                          value={item.description}
                          onChange={(e) => {
                            const updatedHeroSection = [
                              ...destinationData.heroSection,
                            ]; // Copy the current heroSection array
                            updatedHeroSection[index].description =
                              e.target.value; // Update the title at the specific index

                            setDestinationData({
                              ...destinationData,
                              heroSection: updatedHeroSection,
                            });
                          }}
                        ></textarea>
                      </div>{" "}
                      <div className="col-md-4">
                        {!item?.image ? (
                          <FileUpload
                            label="Hero Image"
                            fieldName={`Hero Image ${index + 1}`}
                            setFieldValue={(fieldName, value) => {
                              const updatedHeroSection = [
                                ...destinationData.heroSection,
                              ];
                              updatedHeroSection[index].image = value;
                              setDestinationData({
                                ...destinationData,
                                heroSection: updatedHeroSection,
                              });
                            }}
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
                                const updatedHeroSection = [
                                  ...destinationData.heroSection,
                                ];
                                updatedHeroSection[index].image = "";
                                setDestinationData({
                                  ...destinationData,
                                  heroSection: updatedHeroSection,
                                });
                              }}
                            >
                              <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                            </button>
                          </div>
                        )}

                        {/* <FileUpload
                          label="Hero image"
                          fieldName={`Hero image ${index + 1}`}
                          setFieldValue={(fieldName, value) => {
                            const updatedHeroSection = [
                              ...destinationData.heroSection,
                            ];
                            updatedHeroSection[index].image = value;
                            setDestinationData({
                              ...destinationData,
                              heroSection: updatedHeroSection,
                            });
                          }}
                        /> */}
                      </div>
                      <div className="col-md-1">
                        {index > 0 && (
                          <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() =>
                              setDestinationData((prevState) => {
                                const updatedHeroSection =
                                  prevState.heroSection.filter(
                                    (_, i) => i !== index
                                  );
                                return {
                                  ...prevState,
                                  heroSection: updatedHeroSection,
                                };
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
                    setDestinationData((prevState) => {
                      const updatedHeroSection = [
                        ...prevState.heroSection,
                        { title: "", description: "", image: "" },
                      ];
                      return { ...prevState, heroSection: updatedHeroSection };
                    })
                  }
                >
                  Add Hero Section
                </button>
              </div>

              <div className="mb-4">
                <h4 className="text-light">About Section</h4>
                <div className="mb-3">
                  <label htmlFor="mainImage" className="form-label text-light">
                    Title
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="title"
                    name="title"
                    placeholder="Enter title"
                    required
                    value={destinationData?.aboutSection?.title}
                    onChange={(e) => {
                      setDestinationData({
                        ...destinationData,
                        aboutSection: {
                          ...destinationData.aboutSection,
                          title: e.target.value, // Directly update the 'title' field
                        },
                      });
                    }}
                  />
                </div>

                <div className="mb-3">
                  <label
                    htmlFor="description"
                    className="form-label text-light"
                  >
                    Description
                  </label>

                  <CustomEditor
                    value={destinationData?.aboutSection?.description}
                    onChange={(e) =>
                      setDestinationData({
                        ...destinationData,
                        aboutSection: {
                          ...destinationData.aboutSection,
                          description: e,
                        },
                      })
                    }
                  />
                  {/* <textarea
                    className="form-control"
                    name="description"
                    placeholder="Enter About Description"
                    rows="3"
                    required
                    value={destinationData?.aboutSection?.description}
                    onChange={(e) => {
                      setDestinationData({
                        ...destinationData,
                        aboutSection: {
                          ...destinationData.aboutSection,
                          description: e.target.value,
                        },
                      });
                    }}
                  ></textarea> */}
                </div>
                <div className="mb-3">
                  <h6 className="text-light">Sub Images</h6>
                  <div className="row gy-3">
                    {destinationData?.aboutSection?.subImages.map(
                      (image, index) => (
                        <div key={index} className="col-md-4">
                          {!image ? (
                            <FileUpload
                              label={`SubImage ${index + 1}`}
                              fieldName={`SubImage ${index + 1}`}
                              setFieldValue={(fieldName, value) => {
                                const updatedSubImages = [
                                  ...destinationData.aboutSection.subImages,
                                ];
                                updatedSubImages[index] = value;
                                setDestinationData({
                                  ...destinationData,
                                  aboutSection: {
                                    ...destinationData.aboutSection,
                                    subImages: updatedSubImages,
                                  },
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
                                  const updatedSubImages = [
                                    ...destinationData.aboutSection.subImages,
                                  ];
                                  updatedSubImages[index] = "";
                                  setDestinationData({
                                    ...destinationData,
                                    aboutSection: {
                                      ...destinationData.aboutSection,
                                      subImages: updatedSubImages,
                                    },
                                  });
                                }}
                              >
                                <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                              </button>
                            </div>
                          )}

                          {/* <FileUpload
                            label={`SubImage ${index + 1}`}
                            fieldName={`SubImage ${index + 1}`}
                            setFieldValue={(fieldName, value) => {
                              const updatedSubImages = [
                                ...destinationData.aboutSection.subImages,
                              ];
                              updatedSubImages[index] = value;
                              setDestinationData({
                                ...destinationData,
                                aboutSection: {
                                  ...destinationData.aboutSection,
                                  subImages: updatedSubImages,
                                },
                              });
                            }}
                          /> */}
                        </div>
                      )
                    )}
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
                  Save Destination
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
