"use client";
import Link from "next/link";
import { enqueueSnackbar, SnackbarProvider } from "notistack";
import { useState } from "react";
import FileUpload from "../../../../component/FileUpload";

const Page = () => {
  const [destinationData, setDestinationData] = useState({
    slug: "",
    name: "",
    region: "",
    heroSection: [
      { image: "", title: "", description: "" },
      { image: "", title: "", description: "" },
      { image: "", title: "", description: "" },
    ],
    aboutSection: {
      title: "",
      subImages: ["", "", "", "", "", "", ""],
      description: "",
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDestinationData({
      ...destinationData,
      [name]: value,
    });
  };

  const handleHeroSectionChange = (index, e) => {
    const { name, value } = e.target;
    const updatedHeroSection = [...destinationData.heroSection];
    updatedHeroSection[index][name] = value;
    setDestinationData({ ...destinationData, heroSection: updatedHeroSection });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Form submitted:", destinationData);
    const formData = new FormData();

    const response = await APITemplate("destination/create", "POST", formData);
    console.log(response);
    if (response.success == true) {
      enqueueSnackbar(
        "Login Successful",
        { variant: "success" },
        { autoHideDuration: 500 }
      );
    } else {
      enqueueSnackbar(
        response.message,
        { variant: "error" },
        { autoHideDuration: 500 }
      );
    }
  };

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
              <div class="row mb-4">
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
                    onChange={(e) =>
                      setDestinationData({
                        ...destinationData,
                        slug: e.target.value,
                      })
                    }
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
                    <option value="Africa">Africa</option>
                    <option value="Asia">Asia</option>
                    <option value="Europe">Europe</option>
                  </select>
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
                      {index > 3 && (
                        <button
                          type="button"
                          className="btn btn-danger"
                          onClick={() => removePayinServerIpField(index)}
                          style={{ whiteSpace: "nowrap" }}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {/* <button
                  type="button"
                  className="btn btn-outline-light"
                  style={{ width: "100%" }}
                >
                  Add Hero Section
                </button> */}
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
                  <textarea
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
                  ></textarea>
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
                  // onClick={handleSubmit}
                  className="btn btn-primary btn-lg"
                >
                  Create Destination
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
