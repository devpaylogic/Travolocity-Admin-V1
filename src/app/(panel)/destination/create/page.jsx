"use client";
import Link from "next/link";
import { enqueueSnackbar, SnackbarProvider } from "notistack";
import { useEffect, useState } from "react";
import FileUpload from "../../../../component/FileUpload.jsx";
import { APITemplate } from "../../../../component/API/Template.js";
import { AllRegions } from "../../../../component/global.js";
import CustomEditor from "../../../../component/Editor.jsx";
import { useRouter } from "next/navigation.js";

const Page = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // console.log("Form submitted:", destinationData);

    const formData = new FormData();
    formData.append("destinationData", JSON.stringify(destinationData));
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
      const response = await APITemplate(
        "destination/create",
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
              <div class="row gy-4 mb-4">
                <div class="col-md-4">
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
                    onChange={(e) =>
                      setDestinationData({
                        ...destinationData,
                        name: e.target.value,
                      })
                    }
                  />
                </div>

                <div class="col-md-4">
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
                    // onChange={(e) =>
                    //   setDestinationData({
                    //     ...destinationData,
                    //     slug: e.target.value,
                    //   })
                    // }
                  />
                </div>

                <div class="col-md-4">
                  <label htmlFor="region" className="form-label text-light">
                    Region
                  </label>
                  <select
                    className="form-control"
                    id="region"
                    name="region"
                    required
                    onChange={(e) =>
                      setDestinationData({
                        ...destinationData,
                        region: e.target.value,
                      })
                    }
                  >
                    <option value="">Select Region</option>
                    {AllRegions.map((region) => (
                      <option key={region} value={region}>
                        {region}
                      </option>
                    ))}
                  </select>
                </div>

                <div class="col-md-4">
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
                <div class="col-md-4">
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
                <div class="col-md-4">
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
                  <FileUpload
                    label="image"
                    fieldName={`image`}
                    setFieldValue={(fieldName, value) => {
                      setDestinationData({
                        ...destinationData,
                        image: value,
                      });
                    }}
                  />
                </div>
              </div>

              {/* Hero Section */}
              <div className="my-5">
                <h4 className="text-light">Hero Section</h4>
                {destinationData?.heroSection.map((item, index) => (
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
                            heroSection: updatedHeroSection, // Update the heroSection in the destinationData
                          });
                        }}
                      ></textarea>
                    </div>{" "}
                    <div className="col-md-4">
                      <FileUpload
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
                      />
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
                      (item, index) => (
                        <div className="col-md-4">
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
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="text-end">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                  disabled={loading}
                >
                  {loading && (
                    <div
                      className="spinner-border spinner-border-sm ms-2 "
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
