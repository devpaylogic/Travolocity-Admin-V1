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
  const [experiences, setExperiences] = useState([]);
  const [selectedExperiences, setSelectedExperiences] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState("");

  const [discountSection, setDiscountSection] = useState({
    title: "",
    description: "",
    hrefTitle: "",
    hrefLink: "",
    backImage: "",
  });

  const [seo, setSeo] = useState({
    seoTitle: "",
    pageTitle: "",
    seoKeywords: "",
    canonicalUrl: "",
    seoDescription: "",
  });

  const [destinationData, setDestinationData] = useState({
    slug: "andaman",
    name: "Andaman",
    region: "India",
    image: "",
    pricing: "",
    currency: "₹",
    unit: "per person",
    ratings: "",
    reviews: "",
    funSectionBackImage: "",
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
    reviewsSection: [
      {
        name: "",
        avatar: "",
        title: "",
        description: "",
        images: ["", "", ""],
        ratings: "",
      },
    ],
    tagsSection: [
      {
        title: "",
        tags: "",
      },
    ],
  });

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

    formData.append("seo", JSON.stringify(seo));
    formData.append("template", selectedTemplate);
    formData.append("destinationImage", destinationData.image);
    formData.append(
      "funSectionBackImage",
      destinationData?.funSectionBackImage
    );
    formData.append("discountSectionBackImage", discountSection.backImage);
    formData.append("discountSection", JSON.stringify(discountSection));
    formData.append("destinationData", JSON.stringify(destinationData));
    formData.append("selectedExperiences", JSON.stringify(selectedExperiences));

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

    destinationData?.reviewsSection.map((item, index) => {
      if (item?.avatar && item?.avatar !== "") {
        formData.append(`reviewsSectionAvatar${index}`, item?.avatar);
      }

      if (item?.images?.length > 0) {
        item?.images.map((image, imageIndex) => {
          if (image && image !== "") {
            formData.append(`reviewsSectionImage${index}_${imageIndex}`, image);
          }
        });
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
    const createSlug = destinationData?.name
      ?.replace(/\s+/g, "-")
      .toLowerCase();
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
                    // onChange={(e) =>
                    //   setDestinationData({
                    //     ...destinationData,
                    //     slug: e.target.value,
                    //   })
                    // }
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
                    onChange={(e) =>
                      setDestinationData({
                        ...destinationData,
                        region: e.target.value,
                      })
                    }
                  >
                    <option value="none">Select Region</option>
                    {AllRegions.map((region) => (
                      <option key={region} value={region}>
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
                    placeholder="Enter Pricing"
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
                    placeholder="Enter Currency"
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
                    placeholder="Enter Unit"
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

                <div className="col-md-2">
                  <label className="form-label text-light">Ratings</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Ratings"
                    value={destinationData.ratings}
                    onChange={(e) =>
                      setDestinationData({
                        ...destinationData,
                        ratings: e.target.value,
                      })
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
                    value={destinationData.reviews}
                    onChange={(e) =>
                      setDestinationData({
                        ...destinationData,
                        reviews: e.target.value,
                      })
                    }
                    required
                  />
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
                  {/* <div className="mb-1">
                    <label className="form-label">Experiences</label>
                    <select
                      className="form-select"
                      onChange={(e) => setSelectedExperiences(e.target.value)}
                      value={selectedExperiences}
                    >
                      <option value={""}>Select Experience</option>
                      {experiences &&
                        experiences.length > 0 &&
                        experiences.map((exp, index) => (
                          <option key={index} value={exp._id}>
                            {exp?.title}
                          </option>
                        ))}
                    </select>
                  </div> */}
                </div>
                <div className="col-md-4">
                  <div className="mb-1">
                    <label className="form-label">Select Template</label>
                    <select
                      className="form-select "
                      onChange={(e) => setSelectedTemplate(e.target.value)}
                      value={selectedTemplate}
                    >
                      <option value={""}>Select Template</option>
                      <option value={"template_1"}>Template 1</option>
                      <option value={"template_2"}>Template 2</option>
                    </select>
                  </div>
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

                <div className="col-md-4">
                  <FileUpload
                    label="Fun Section Image"
                    fieldName={`funSectionBackImage`}
                    setFieldValue={(fieldName, value) =>
                      setDestinationData({
                        ...destinationData,
                        funSectionBackImage: value,
                      })
                    }
                  />
                </div>
              </div>

              {/* Hero Section */}
              <div className="my-5">
                <h4 className="text-light fw-semibold">Hero Section</h4>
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
                        ...prevState?.heroSection,
                        { title: "", description: "", image: "" },
                      ];
                      return { ...prevState, heroSection: updatedHeroSection };
                    })
                  }
                >
                  Add Hero Section
                </button>
              </div>

              {/* About Section */}
              <div className="mb-4">
                <h4 className="text-light fw-semibold">About Section</h4>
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
                </div>
                <div className="mb-3">
                  <h6 className="text-light">Sub Images</h6>
                  <div className="row gy-3">
                    {destinationData?.aboutSection?.subImages.map(
                      (item, index) => (
                        <div key={index} className="col-md-4">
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

              {/* Reviews Section */}
              <div className="mb-4">
                {destinationData?.reviewsSection.map((item, index) => (
                  <div key={index} className="row gy-3 mb-4">
                    <h4 className="col-md-12 text-light fw-semibold mt-4">
                      Reviews Section {index + 1}
                    </h4>
                    <div className="col-md-4">
                      <label className="form-label text-light">
                        {" "}
                        User Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name={`title ${index + 1}`}
                        placeholder="Enter Username"
                        required
                        value={item.name}
                        onChange={(e) => {
                          const updatedReviewsSection = [
                            ...destinationData.reviewsSection,
                          ];
                          updatedReviewsSection[index].name = e.target.value;

                          setDestinationData({
                            ...destinationData,
                            reviewsSection: updatedReviewsSection,
                          });
                        }}
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label text-light">Title</label>
                      <input
                        type="text"
                        className="form-control"
                        name={`title ${index + 1}`}
                        placeholder="Enter Title"
                        required
                        value={item.title}
                        onChange={(e) => {
                          const updatedReviewsSection = [
                            ...destinationData.reviewsSection,
                          ];
                          updatedReviewsSection[index].title = e.target.value;

                          setDestinationData({
                            ...destinationData,
                            reviewsSection: updatedReviewsSection,
                          });
                        }}
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="form-label text-light">Rating</label>
                      <input
                        type="number"
                        className="form-control"
                        name={`title ${index + 1}`}
                        placeholder="Insert Rating"
                        required
                        value={item.ratings}
                        onChange={(e) => {
                          const updatedReviewsSection = [
                            ...destinationData.reviewsSection,
                          ];
                          updatedReviewsSection[index].ratings = e.target.value;
                          setDestinationData({
                            ...destinationData,
                            reviewsSection: updatedReviewsSection,
                          });
                        }}
                      />
                    </div>
                    <div className="col-md-8">
                      <label className="form-label text-light">
                        Description
                      </label>
                      <textarea
                        className="form-control"
                        name={`description ${index + 1}`}
                        placeholder="Enter Description"
                        rows="2"
                        required
                        value={item.description}
                        onChange={(e) => {
                          const updatedReviewsSection = [
                            ...destinationData.reviewsSection,
                          ]; // Copy the current reviewsSection array
                          updatedReviewsSection[index].description =
                            e.target.value; // Update the title at the specific index

                          setDestinationData({
                            ...destinationData,
                            reviewsSection: updatedReviewsSection, // Update the reviewsSection in the destinationData
                          });
                        }}
                      ></textarea>
                    </div>{" "}
                    <div className="col-md-4">
                      <FileUpload
                        label="Avatar image"
                        fieldName={`Avatar image ${index + 1}`}
                        setFieldValue={(fieldName, value) => {
                          const updatedReviewsSection = [
                            ...destinationData.reviewsSection,
                          ];
                          updatedReviewsSection[index].avatar = value;
                          setDestinationData({
                            ...destinationData,
                            reviewsSection: updatedReviewsSection,
                          });
                        }}
                      />
                    </div>
                    <h6 className="text-light">Review Images</h6>
                    {item?.images?.length > 0 &&
                      item?.images.map((image, imageIndex) => (
                        <div className="col-md-4" key={imageIndex}>
                          <FileUpload
                            label={`Review ${imageIndex + 1}`}
                            fieldName={`Review ${imageIndex + 1}`}
                            setFieldValue={(fieldName, value) => {
                              const updatedReviewsSection = [
                                ...destinationData.reviewsSection,
                              ];
                              updatedReviewsSection[index].images[imageIndex] =
                                value;

                              setDestinationData({
                                ...destinationData,
                                reviewsSection: updatedReviewsSection,
                              });
                            }}
                          />
                        </div>
                      ))}
                    <div className="ms-3">
                      <button
                        type="button"
                        className="btn btn-outline-light"
                        onClick={() =>
                          setDestinationData((prevState) => {
                            const updatedReviewsSection = [
                              ...prevState.reviewsSection,
                            ];

                            if (updatedReviewsSection[index]) {
                              updatedReviewsSection[index].images.push(""); // Add one more empty image slot
                            }

                            return {
                              ...prevState,
                              reviewsSection: updatedReviewsSection,
                            };
                          })
                        }
                      >
                        Add one more image
                      </button>
                    </div>
                    {/* <div className="col-md-1">
                   {index > 0 && (
                     <button
                       type="button"
                       className="btn btn-danger"
                       onClick={() =>
                         setDestinationData((prevState) => {
                           const updatedReviewsSection =
                             prevState.reviewsSection.filter(
                               (_, i) => i !== index
                             );
                           return {
                             ...prevState,
                             reviewsSection: updatedReviewsSection,
                           };
                         })
                       }
                     >
                       Remove
                     </button>
                   )}
                 </div> */}
                  </div>
                ))}
                <button
                  type="button"
                  className="btn btn-outline-light"
                  onClick={() =>
                    setDestinationData((prevState) => {
                      const updatedReviewsSection = [
                        ...prevState.reviewsSection,
                        {
                          name: "",
                          avatar: "",
                          title: "",
                          description: "",
                          images: ["", "", ""],
                          ratings: "",
                        },
                      ];
                      return {
                        ...prevState,
                        reviewsSection: updatedReviewsSection,
                      };
                    })
                  }
                >
                  Add Review Section
                </button>
              </div>

              {/* Discount Section */}
              <div className="mb-4 py-4">
                <h4 className="col-md-12 text-light fw-semibold mt-4">
                  Discount Section
                </h4>
                <div className="row align-items-start gy-4 ms-1 mb-3">
                  <div className="col-md-4">
                    <label className="form-label text-light">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      name={`title`}
                      placeholder="Enter Discount Title"
                      required
                      value={discountSection.title}
                      onChange={(e) => {
                        setDiscountSection({
                          ...discountSection,
                          title: e.target.value,
                        });
                      }}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label text-light">Href Title</label>
                    <input
                      type="text"
                      className="form-control"
                      name={`hrefTitle`}
                      placeholder="Enter Discount HrefTitle"
                      required
                      value={discountSection.hrefTitle}
                      onChange={(e) => {
                        setDiscountSection({
                          ...discountSection,
                          hrefTitle: e.target.value,
                        });
                      }}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label text-light">Href Link</label>
                    <input
                      type="text"
                      className="form-control"
                      name={`hrefLink`}
                      placeholder="Enter Discount HrefLink"
                      required
                      value={discountSection.hrefLink}
                      onChange={(e) => {
                        setDiscountSection({
                          ...discountSection,
                          hrefLink: e.target.value,
                        });
                      }}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label text-light">Description</label>
                    <textarea
                      className="form-control"
                      name={`description`}
                      placeholder="Enter Discount Description"
                      rows="2"
                      required
                      value={discountSection.description}
                      onChange={(e) => {
                        setDiscountSection({
                          ...discountSection,
                          description: e.target.value,
                        });
                      }}
                    ></textarea>
                  </div>{" "}
                  <div className="col-md-4">
                    <FileUpload
                      label="Discount back image"
                      fieldName={`backImage`}
                      setFieldValue={(fieldName, value) => {
                        setDiscountSection({
                          ...discountSection,
                          backImage: value,
                        });
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Tags Section */}
              <div className="mb-4 py-4">
                <h4 className="text-light fw-semibold">Tags Section</h4>
                {destinationData?.tagsSection?.length > 0 &&
                  destinationData?.tagsSection.map((item, index) => (
                    <div
                      key={index}
                      className="row align-items-end gy-4 ms-1 mb-3"
                    >
                      <div className="col-md-5">
                        <label
                          htmlFor="mainImage"
                          className="form-label text-light"
                        >
                          Title
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="title"
                          name="title"
                          placeholder="Enter title"
                          required
                          value={item?.title}
                          onChange={(e) => {
                            const updatedTagsSection = [
                              ...destinationData.tagsSection,
                            ];
                            updatedTagsSection[index].title = e.target.value;
                            setDestinationData({
                              ...destinationData,
                              tagsSection: updatedTagsSection,
                            });
                          }}
                        />
                      </div>
                      <div className="col-md-5">
                        <label
                          htmlFor="mainImage"
                          className="form-label text-light"
                        >
                          Tags
                        </label>
                        <input
                          className="form-control"
                          name={`tags ${index + 1}`}
                          placeholder="Enter tags"
                          // rows="2"
                          required
                          value={item?.tags}
                          onChange={(e) => {
                            const updatedTagsSection = [
                              ...destinationData.tagsSection,
                            ];
                            updatedTagsSection[index].tags = e.target.value;
                            setDestinationData({
                              ...destinationData,
                              tagsSection: updatedTagsSection,
                            });
                          }}
                        />
                      </div>
                      <div className="col-md-2">
                        {index > 0 && (
                          <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() =>
                              setDestinationData((prevState) => {
                                const updatedTagsSection =
                                  prevState.tagsSection.filter(
                                    (_, i) => i !== index
                                  );
                                return {
                                  ...prevState,
                                  tagsSection: updatedTagsSection,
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
                  className="btn btn-outline-light mt-4 ms-4"
                  onClick={() =>
                    setDestinationData((prevState) => {
                      const updatedTagsSection = [
                        ...prevState.tagsSection,
                        {
                          title: "",
                          tags: "",
                        },
                      ];
                      return {
                        ...prevState,
                        tagsSection: updatedTagsSection,
                      };
                    })
                  }
                >
                  Add Tags Section
                </button>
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
