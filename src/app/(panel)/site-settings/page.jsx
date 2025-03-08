"use client";
import { enqueueSnackbar, SnackbarProvider } from "notistack";
import React, { useEffect, useState } from "react";
import { APITemplate } from "../../../component/API/Template.js";
import FileUpload from "../../../component/FileUpload.jsx";

const Page = () => {
  const [loading, setLoading] = useState(false);
  const [siteName, setSiteName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [footerDescription, setFooterDescription] = useState("");
  const [whatsappContact, setWhatsappContact] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [desktopLogo, setDesktopLogo] = useState("");
  const [mobileLogo, setMobileLogo] = useState("");
  const [footerLogo, setFooterLogo] = useState("");
  const [footerBackImage, setFooterBackImage] = useState("");
  const [funSectionBackImage, setFunSectionBackImage] = useState("");
  const [partnars, setPartnars] = useState(["", "", "", "", ""]);
  const [seo, setSeo] = useState({
    seoTitle: "",
    pageTitle: "",
    seoKeywords: "",
    canonicalUrl: "",
    seoDescription: "",
  });

  const [dealsPageHero, setDealsPageHero] = useState([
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

  const [searchPageHero, setSearchPageHero] = useState([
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

  const [socialMedia, setSocialMedia] = useState({
    instagram: "",
    linkedin: "",
    twitter: "",
    medium: "",
    reddit: "",
    pinterest: "",
    facebook: "",
    discord: "",
    quora: "",
  });

  const [siteStats, setSiteStats] = useState([
    {
      number: "35+",
      title: "Years Experience",
    },
    {
      number: "57+",
      title: "World partners",
    },
    {
      number: "10+",
      title: "Approved Security",
    },
    {
      number: "2,237,216",
      title: "Happy Customers",
    },
  ]);

  const handleDealsHeroSectionChange = (index, field, value) => {
    setDealsPageHero((prevState) => {
      const updatedHeroSection = [...prevState];
      updatedHeroSection[index][field] = value;
      return updatedHeroSection;
    });
  };

  const handleSearchHeroSectionChange = (index, field, value) => {
    setSearchPageHero((prevState) => {
      const updatedHeroSection = [...prevState];
      updatedHeroSection[index][field] = value;
      return updatedHeroSection;
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await APITemplate(`settings/all`, "GET");
        setSiteName(response.data?.siteName);
        setEmail(response.data?.email);
        setAddress(response.data?.address);
        setWhatsappContact(response.data?.whatsappContact);
        setContactNumber(response.data?.contactNumber);
        setFooterDescription(response.data?.footerDescription);
        setSocialMedia(response.data?.socialMedia);
        setPartnars(
          response.data?.partnars?.length > 0 && response.data?.partnars
        );
        setDealsPageHero(
          response.data?.dealsPageHero?.length > 0
            ? response.data?.dealsPageHero
            : dealsPageHero
        );

        setSearchPageHero(
          response.data?.searchPageHero?.length > 0
            ? response.data?.searchPageHero
            : searchPageHero
        );

        setDesktopLogo(response?.data?.desktopLogo);
        setMobileLogo(response?.data?.mobileLogo);
        setFooterLogo(response?.data?.footerLogo);
        setFooterBackImage(response?.data?.footerBackImage);
        setFunSectionBackImage(response?.data?.funSectionBackImage);
        if (response.data?.seo) {
          setSeo(response.data?.seo);
        }
      } catch (error) {
        console.error("Error fetching settings:", error);
      }
    };

    fetchData();
  }, []);

  const handleSocialMediaChange = (e) => {
    const { name, value } = e.target;
    setSocialMedia((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("seo", JSON.stringify(seo));
    formData.append("email", email);
    formData.append("address", address);
    formData.append("siteName", siteName);
    formData.append("footerDescription", footerDescription);
    formData.append("whatsappContact", whatsappContact);
    formData.append("contactNumber", contactNumber);
    formData.append("desktopLogo", desktopLogo);
    formData.append("mobileLogo", mobileLogo);
    formData.append("footerLogo", footerLogo);
    formData.append("footerBackImage", footerBackImage);
    formData.append("funSectionBackImage", funSectionBackImage);
    formData.append("siteStats", JSON.stringify(siteStats));
    formData.append("socialMedia", JSON.stringify(socialMedia));
    formData.append("partnars", JSON.stringify(partnars));
    formData.append("dealsPageHero", JSON.stringify(dealsPageHero));
    formData.append("searchPageHero", JSON.stringify(searchPageHero));

    dealsPageHero.map((item, index) => {
      formData.append("dealsPageHeroImage" + index, item.image);
    });

    searchPageHero.map((item, index) => {
      formData.append("searchPageHeroImage" + index, item.image);
    });

    partnars?.length > 0 &&
      partnars.map((item, index) => {
        if (item && item !== "") {
          formData.append(`partnarsImage${index}`, item);
        }
      });

    try {
      const response = await APITemplate(`settings/update`, "PUT", formData, {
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
                    Site Name
                  </label>
                  <input
                    className="form-control"
                    required
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Enter Site Name"
                    value={siteName}
                    onChange={(e) => setSiteName(e.target.value)}
                  />
                </div>

                <div className="col-md-4">
                  <label htmlFor="email" className="form-label text-light">
                    Email
                  </label>
                  <input
                    className="form-control"
                    required
                    id="email"
                    type="text"
                    name="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="col-md-4">
                  <label htmlFor="address" className="form-label text-light">
                    Address
                  </label>
                  <input
                    className="form-control"
                    required
                    id="address"
                    type="text"
                    name="address"
                    placeholder="Enter Address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>

                <div className="col-md-4">
                  <label
                    htmlFor="contactNumber"
                    className="form-label text-light"
                  >
                    Contact Number
                  </label>
                  <input
                    className="form-control"
                    required
                    id="contactNumber"
                    type="text"
                    name="contactNumber"
                    placeholder="Enter Contact Number"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                  />
                </div>
                <div className="col-md-4">
                  <label
                    htmlFor="whatsappContact"
                    className="form-label text-light"
                  >
                    Whatsapp Contact
                  </label>
                  <input
                    className="form-control"
                    required
                    id="whatsappContact"
                    type="text"
                    name="whatsappContact"
                    placeholder="Enter Contact Number"
                    value={whatsappContact}
                    onChange={(e) => setWhatsappContact(e.target.value)}
                  />
                </div>
                <div className="col-md-4"></div>

                <div className="col-md-4">
                  {!desktopLogo ? (
                    <FileUpload
                      label="Desktop Logo Image"
                      fieldName={`desktopLogo`}
                      setFieldValue={(fieldName, value) => {
                        setDesktopLogo(value);
                      }}
                    />
                  ) : (
                    <div className="">
                      <label
                        htmlFor="desktopLogo"
                        className="form-label text-light"
                      >
                        Desktop Logo
                      </label>
                      <div className="d-flex align-items-center gap-3 mt-1">
                        <img
                          src={
                            typeof desktopLogo == "string"
                              ? desktopLogo
                              : URL.createObjectURL(desktopLogo)
                          }
                          alt="Desktop Logo Preview"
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
                            setDesktopLogo(null);
                          }}
                        >
                          <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="col-md-4">
                  {!mobileLogo ? (
                    <FileUpload
                      label="Mobile Logo Image"
                      fieldName={`mobileLogo`}
                      setFieldValue={(fieldName, value) => {
                        setMobileLogo(value);
                      }}
                    />
                  ) : (
                    <div className="">
                      <label
                        htmlFor="mobileLogo"
                        className="form-label text-light"
                      >
                        Mobile Logo
                      </label>
                      <div className="d-flex align-items-center gap-3 mt-1">
                        <img
                          src={
                            typeof mobileLogo == "string"
                              ? mobileLogo
                              : URL.createObjectURL(mobileLogo)
                          }
                          alt="Mobile Logo Preview"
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
                            setMobileLogo(null);
                          }}
                        >
                          <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="col-md-4">
                  {!footerLogo ? (
                    <FileUpload
                      label="Footer Logo Image"
                      fieldName={`footerLogo`}
                      setFieldValue={(fieldName, value) => {
                        setFooterLogo(value);
                      }}
                    />
                  ) : (
                    <div className="">
                      <label
                        htmlFor="footerLogo"
                        className="form-label text-light"
                      >
                        Footer Logo
                      </label>
                      <div className="d-flex align-items-center gap-3 mt-1">
                        <img
                          src={
                            typeof footerLogo == "string"
                              ? footerLogo
                              : URL.createObjectURL(footerLogo)
                          }
                          alt="Desktop Logo Preview"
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
                            setFooterLogo(null);
                          }}
                        >
                          <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="col-md-4">
                  {!footerBackImage ? (
                    <FileUpload
                      label="Footer Back Image"
                      fieldName={`footerBackImage`}
                      setFieldValue={(fieldName, value) => {
                        setFooterBackImage(value);
                      }}
                    />
                  ) : (
                    <div className="">
                      <label
                        htmlFor="footerBackImage"
                        className="form-label text-light"
                      >
                        Footer Back Image
                      </label>
                      <div className="d-flex align-items-center gap-3 mt-1">
                        <img
                          src={
                            typeof footerBackImage == "string"
                              ? footerBackImage
                              : URL.createObjectURL(footerBackImage)
                          }
                          alt="Footer Back Preview"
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
                            setFooterBackImage(null);
                          }}
                        >
                          <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="col-md-4">
                  {!funSectionBackImage ? (
                    <FileUpload
                      label="Fun Section Back Image"
                      fieldName={`funSectionBackImage`}
                      setFieldValue={(fieldName, value) => {
                        setFunSectionBackImage(value);
                      }}
                    />
                  ) : (
                    <div className="">
                      <label
                        htmlFor="funSectionBackImage"
                        className="form-label text-light"
                      >
                        Fun Back Image
                      </label>
                      <div className="d-flex align-items-center gap-3 mt-1">
                        <img
                          src={
                            typeof funSectionBackImage == "string"
                              ? funSectionBackImage
                              : URL.createObjectURL(funSectionBackImage)
                          }
                          alt="Fun Section Back Preview"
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
                            setFunSectionBackImage(null);
                          }}
                        >
                          <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {siteStats?.length > 0 &&
                  siteStats.map((stat, index) => {
                    return (
                      <div key={index} className="col-md-3">
                        <label
                          htmlFor={`title-${index}`}
                          className="form-label text-light"
                        >
                          Title and Number
                        </label>
                        <input
                          className="form-control"
                          required
                          id={`number-${index}`}
                          type="text"
                          name="number"
                          placeholder="Enter Number"
                          value={stat.number}
                          onChange={(e) => {
                            const updatedStats = [...siteStats];
                            updatedStats[index].number = e.target.value;
                            setSiteStats(updatedStats);
                          }}
                        />
                        <input
                          className="form-control"
                          required
                          id={`title-${index}`}
                          type="text"
                          name="title"
                          placeholder="Enter Stat Title"
                          value={stat.title}
                          onChange={(e) => {
                            const updatedStats = [...siteStats];
                            updatedStats[index].title = e.target.value;
                            setSiteStats(updatedStats);
                          }}
                        />
                      </div>
                    );
                  })}

                <div className="col-md-8">
                  <label
                    htmlFor="footerDescription"
                    className="form-label text-light"
                  >
                    Footer Description
                  </label>
                  <textarea
                    className="form-control"
                    required
                    id="footerDescription"
                    type="text"
                    rows="8"
                    name="footerDescription"
                    placeholder="Enter Footer Description"
                    value={footerDescription}
                    onChange={(e) => setFooterDescription(e.target.value)}
                  />
                </div>
              </div>
              <div className="fs-4 fw-medium text-white mt-5 mb-4 text-nowrap">
                Social Media Links{" "}
              </div>
              <div className="row gy-4 mb-5">
                <div className="col-md-4">
                  <div className="d-flex flex-column gap-1 w-100">
                    <div className="fs-5 w-250 text-nowrap">Instagram </div>{" "}
                    <input
                      type="text"
                      name="instagram"
                      value={socialMedia?.instagram}
                      onChange={handleSocialMediaChange}
                      className="form-control form-control-lg "
                      placeholder="Instagram"
                    />
                  </div>
                </div>{" "}
                <div className="col-md-4">
                  <div className="d-flex flex-column gap-1 w-100">
                    <div className="fs-5 w-250 text-nowrap">LinkedIn </div>{" "}
                    <input
                      type="text"
                      name="linkedin"
                      value={socialMedia?.linkedin}
                      onChange={handleSocialMediaChange}
                      className="form-control form-control-lg "
                      placeholder="LinkedIn"
                    />
                  </div>
                </div>{" "}
                <div className="col-md-4">
                  <div className="d-flex flex-column gap-1 w-100">
                    <div className="fs-5 w-250 text-nowrap">Twitter </div>{" "}
                    <input
                      type="text"
                      name="twitter"
                      value={socialMedia?.twitter}
                      onChange={handleSocialMediaChange}
                      className="form-control form-control-lg "
                      placeholder="Twitter"
                    />
                  </div>
                </div>{" "}
                <div className="col-md-4">
                  <div className="d-flex flex-column gap-1 w-100">
                    <div className="fs-5 w-250 text-nowrap">Medium </div>{" "}
                    <input
                      type="text"
                      name="medium"
                      value={socialMedia?.medium}
                      onChange={handleSocialMediaChange}
                      className="form-control form-control-lg "
                      placeholder="Medium"
                    />
                  </div>
                </div>{" "}
                <div className="col-md-4">
                  <div className="d-flex flex-column gap-1 w-100">
                    <div className="fs-5 w-250 text-nowrap">Reddit </div>{" "}
                    <input
                      type="text"
                      name="reddit"
                      value={socialMedia?.reddit}
                      onChange={handleSocialMediaChange}
                      className="form-control form-control-lg "
                      placeholder="Reddit"
                    />
                  </div>
                </div>{" "}
                <div className="col-md-4">
                  <div className="d-flex flex-column gap-1 w-100">
                    <div className="fs-5 w-250 text-nowrap">Pinterest </div>{" "}
                    <input
                      type="text"
                      name="pinterest"
                      value={socialMedia?.pinterest}
                      onChange={handleSocialMediaChange}
                      className="form-control form-control-lg "
                      placeholder="Pinterest"
                    />
                  </div>
                </div>{" "}
                <div className="col-md-4">
                  <div className="d-flex flex-column gap-1 w-100">
                    <div className="fs-5 w-250 text-nowrap">Facebook </div>{" "}
                    <input
                      type="text"
                      name="facebook"
                      value={socialMedia?.facebook}
                      onChange={handleSocialMediaChange}
                      className="form-control form-control-lg"
                      placeholder="Facebook"
                    />
                  </div>
                </div>{" "}
                <div className="col-md-4">
                  <div className="d-flex flex-column gap-1 w-100">
                    <div className="fs-5 w-250 text-nowrap">Discord </div>{" "}
                    <input
                      type="text"
                      name="discord"
                      value={socialMedia?.discord}
                      onChange={handleSocialMediaChange}
                      className="form-control form-control-lg "
                      placeholder="Discord"
                    />
                  </div>
                </div>{" "}
                <div className="col-md-4">
                  <div className="d-flex flex-column gap-1 w-100">
                    <div className="fs-5 w-250 text-nowrap">Quora </div>{" "}
                    <input
                      type="text"
                      name="quora"
                      value={socialMedia?.quora}
                      onChange={handleSocialMediaChange}
                      className="form-control form-control-lg "
                      placeholder="Quora"
                    />
                  </div>
                </div>
              </div>

              <div className="fs-4 fw-medium text-white mt-5 mb-4 text-nowrap">
                Partners{" "}
              </div>
              <div className="row gy-4 mb-5">
                {partnars?.length > 0 &&
                  partnars.map((image, index) => {
                    return (
                      <div key={index} className="col-md-4">
                        {!image ? (
                          <div className="position-relative">
                            <FileUpload
                              key={index}
                              label={`Image ${index + 1}`}
                              fieldName={`image ${index + 1}`}
                              setFieldValue={(fieldName, value) => {
                                const updatedImages = [...partnars];
                                updatedImages[index] = value;

                                setPartnars(updatedImages); // Directly update the state
                              }}
                            />
                            {index > 4 && (
                              <div
                                type="button"
                                className="btn btn-outline-danger position-absolute p-2"
                                style={{ top: "38px", right: "15px" }}
                                onClick={() => {
                                  const updatedImages = partnars.filter(
                                    (_, i) => i !== index
                                  );
                                  setPartnars(updatedImages);
                                }}
                              >
                                <i className="fa-solid fa-trash text-danger fa-lg text-white"></i>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="d-flex align-items-center gap-3">
                            <img
                              src={
                                typeof image === "string"
                                  ? image
                                  : URL.createObjectURL(image)
                              }
                              alt="Partnar Preview"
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
                                const updatedImages = [...partnars];
                                updatedImages[index] = "";
                                setPartnars(updatedImages);
                              }}
                            >
                              <i className="fa-solid fa-trash fa-lg text-white p-2"></i>
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                <div>
                  <button
                    type="button"
                    className="btn btn-outline-light"
                    onClick={() =>
                      setPartnars((prevState) => {
                        return [...prevState, ""];
                      })
                    }
                  >
                    Add one more image
                  </button>
                </div>
              </div>

              {/*Deals Hero Section */}
              <div className="mb-5">
                <h4 className="text-light fs-2 fw-semibold mb-2">
                  Deals Hero Section
                </h4>
                {dealsPageHero?.length > 0 &&
                  dealsPageHero.map((item, index) => (
                    <div key={index} className="row mb-4 ps-3">
                      <div className="col-md-4">
                        <label className="form-label text-light">Title</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Hero Title"
                          value={item.title}
                          onChange={(e) =>
                            handleDealsHeroSectionChange(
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
                            handleDealsHeroSectionChange(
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
                              handleDealsHeroSectionChange(
                                index,
                                "image",
                                value
                              )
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
                                handleDealsHeroSectionChange(
                                  index,
                                  "image",
                                  ""
                                );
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
                              setDealsPageHero((prevState) => {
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
                      setDealsPageHero((prevState) => [
                        ...prevState,
                        { title: "", description: "", image: "" },
                      ]);
                    }}
                  >
                    Add Hero Section
                  </button>
                </div>
              </div>

              {/*Search Hero Section */}
              <div className="mb-5">
                <h4 className="text-light fs-2 fw-semibold mb-2">
                  Search Hero Section
                </h4>
                {searchPageHero?.length > 0 &&
                  searchPageHero.map((item, index) => (
                    <div key={index} className="row mb-4 ps-3">
                      <div className="col-md-4">
                        <label className="form-label text-light">Title</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter Hero Title"
                          value={item.title}
                          onChange={(e) =>
                            handleSearchHeroSectionChange(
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
                            handleSearchHeroSectionChange(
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
                              handleSearchHeroSectionChange(
                                index,
                                "image",
                                value
                              )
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
                                handleSearchHeroSectionChange(
                                  index,
                                  "image",
                                  ""
                                );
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
                              setSearchPageHero((prevState) => {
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
                      setSearchPageHero((prevState) => [
                        ...prevState,
                        { title: "", description: "", image: "" },
                      ]);
                    }}
                  >
                    Add Hero Section
                  </button>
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
                  Update Settings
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
