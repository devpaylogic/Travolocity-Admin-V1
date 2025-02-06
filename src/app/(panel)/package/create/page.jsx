"use client";
import Link from "next/link";
import { SnackbarProvider } from "notistack";
import { useState } from "react";
import FileUpload from "../../../../component/FileUpload";

const Page = () => {
  const [generalFields, setGeneralFields] = useState({
    title: "",
    highlightedTitle: "",
    destination: "",
    location: "",
    currency: "",
    href: "",
    isBest: false,
    isFeatured: false,
    isFriendly: false,
    isFamily: false,
    image: "",
    pricing: "",
    unit: "",
    rating: 0,
    review: "",
    availabilityLink: "",
    enquiryLink: "",
    flight: "",
    leavingFrom: "",
    leavingOn: "",
    roomDetails: {
      totalRooms: 0,
      guestLimits: 0,
    },
  });

  const [heroSection, setHeroSection] = useState([
    { title: "", description: "", image: "" },
  ]);

  const [hotels, setHotels] = useState([
    {
      include: false,
      name: "",
      address: "",
      images: ["", "", "", "", ""],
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
    { name: "", from: "", to: "", route: "" },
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

  const [notes, setNotes] = useState({ title: "", details: ["", ""] });
  const [terms, setTerms] = useState({ title: "", details: ["", ""] });

  const handlegeneralFieldsChange = (fieldName, value) => {
    setGeneralFields({
      ...generalFields,
      [fieldName]: value,
    });
  };

  const handleMapChange = (section, index, name, value) => {
    let kb = {
      ...formData,
      [section]: [
        ...formData[section],
        {
          ...formData[section][index],
          [name]: value,
        },
      ],
    };
    console.log(kb);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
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

  const handleDaysSectionChange = (index, field, value) => {
    const updatedDaysSection = [...formData.daysSection];
    updatedDaysSection[index][field] = value;
    setFormData({
      ...formData,
      daysSection: updatedDaysSection,
    });
  };

  const handleInclusionSectionChange = (index, field, value) => {
    const updatedInclusionSection = [...formData.inclusionSection];
    updatedInclusionSection[index][field] = value;
    setFormData({
      ...formData,
      inclusionSection: updatedInclusionSection,
    });
  };

  const handleHotelSectionChange = (hotelIndex, field, value) => {
    const updatedHotels = [...formData.packageDetails.hotels];
    updatedHotels[hotelIndex][field] = value;
    setFormData({
      ...formData,
      packageDetails: {
        ...formData.packageDetails,
        hotels: updatedHotels,
      },
    });
  };

  const handleFlightSectionChange = (index, field, value) => {
    const updatedFlights = [...formData.flights];
    updatedFlights[index][field] = value;
    setFormData({
      ...formData,
      flights: updatedFlights,
    });
  };

  const handleRemoveSection = (section, index) => {
    const updatedSection = formData[section].filter((_, i) => i !== index);
    setFormData({
      ...formData,
      [section]: updatedSection,
    });
  };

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
              {/* General Fields */}
              <div class="row mb-4">
                <div class="col-md-4">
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

                <div class="col-md-4">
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

                <div class="col-md-4">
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
                    <option value="">Select Destination</option>
                    <option value="africa">Africa</option>
                    <option value="asia">Asia</option>
                    <option value="europe">Europe</option>
                  </select>
                </div>

                <div class="col-md-4">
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
                <div class="col-md-4">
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
                <div class="col-md-4">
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
                <div class="col-md-4">
                  <div className="mb-4">
                    <label className="form-label text-light">Location</label>
                    <input
                      type="text"
                      className="form-control"
                      value={generalFields.title}
                      onChange={(e) =>
                        handlegeneralFieldsChange("location", e.target.value)
                      }
                      required
                    />
                  </div>
                </div>
                <div class="col-md-8">
                  <div className="mb-4">
                    <label className="form-label text-light">Flight</label>
                    <input
                      type="text"
                      className="form-control"
                      value={generalFields.flight}
                      onChange={(e) =>
                        handlegeneralFieldsChange("flight", e.target.value)
                      }
                      required
                    />
                  </div>
                </div>
                <div class="col-md-4">
                  <div className="mb-4">
                    <label className="form-label text-light">
                      Leaving From
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={generalFields.leavingFrom}
                      onChange={(e) =>
                        generalFields("leavingFrom", e.target.value)
                      }
                      required
                    />
                  </div>
                </div>
                <div class="col-md-4">
                  <div className="mb-4">
                    <label className="form-label text-light">Leaving On</label>
                    <input
                      type="text"
                      className="form-control"
                      value={generalFields.leavingOn}
                      onChange={(e) =>
                        handlegeneralFieldsChange("leavingOn", e.target.value)
                      }
                      required
                    />
                  </div>
                </div>
                <div class="col-md-4">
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
                              [totalRooms]: value,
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
                              [guestLimits]: value,
                            },
                          }))
                        }
                        required
                      />
                    </div>
                  </div>
                </div>

                <div class="col-md-4">
                  <div className="container-fluid mb-4">
                    <label className="form-label text-light">Categories</label>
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
                          checked={generalFields.isFriends}
                          onChange={(e) =>
                            handlegeneralFieldsChange(
                              "isFriends",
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
                    </div>
                  </div>
                </div>

                <div className="col-md-4">
                  <FileUpload
                    label="Featured image"
                    fieldName="image"
                    setFieldValue={(value) =>
                      handlegeneralFieldsChange("image", value)
                    }
                  />
                </div>
              </div>

              {/* Hero Section */}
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
                          handleHeroSectionChange(index, "title", value)
                        }
                        required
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
                          handleHeroSectionChange(index, "description", value)
                        }
                        required
                      ></textarea>
                    </div>
                    <div className="col-md-4">
                      <FileUpload
                        label="Hero Image"
                        fieldName={`Hero Image ${index + 1}`}
                        setFieldValue={(value) =>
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

              {/* Details Section */}
              <div className="my-5">
                <hr />
                <h4 className="text-light fs-3 fw-semibold">Package Details</h4>
                <div className="row mb-4">
                  <div className="col-md-4">
                    <label className="form-label text-light">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Hero Title"
                      required
                    />
                  </div>
                  <div className="col-md-8">
                    <label className="form-label text-light">Description</label>
                    <textarea
                      className="form-control"
                      placeholder="Enter Hero Description"
                      rows="1"
                      required
                    ></textarea>
                  </div>
                </div>

                <h4 className="text-light">Flights</h4>
                {flights.map((flight, index) => (
                  <div key={index} className="row align-items-end mb-4 pe-3">
                    <div className="col-md-3">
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
                        required
                      />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label text-light">From</label>
                      <input
                        type="text"
                        className="form-control"
                        value={flight.from}
                        onChange={(e) =>
                          handleFlightsChange(index, "from", e.target.value)
                        }
                        required
                      />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label text-light">To</label>
                      <input
                        type="text"
                        className="form-control"
                        value={flight.to}
                        onChange={(e) =>
                          handleFlightsChange(index, "to", e.target.value)
                        }
                        required
                      />
                    </div>
                    <div className="col-md-2">
                      <label className="form-label text-light">Route</label>
                      <input
                        type="text"
                        className="form-control"
                        value={flight.route}
                        onChange={(e) =>
                          handleFlightsChange(index, "route", e.target.value)
                        }
                        required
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
                      { name: "", from: "", to: "", route: "" },
                    ])
                  }
                >
                  Add Flight
                </button>
              </div>

              {/* Hotel Section */}
              <div className="my-5">
                <h4 className="text-light">Hotel Section</h4>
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
                          handleHotelsChange(hotelIndex, "name", e.target.value)
                        }
                        required
                      />
                    </div>
                    <div className="col-md-8">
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
                        required
                      />
                    </div>

                    {/* Map through the hotel images and render FileUpload */}
                    {hotel?.images.map((img, imgIndex) => {
                      return (
                        <div key={imgIndex} className="col-md-4">
                          <FileUpload
                            label={`Image ${imgIndex + 1}`}
                            fieldName={`image ${imgIndex + 1}`}
                            setFieldValue={(fieldName, value) => {
                              const updatedImages = [...hotel?.images];
                              updatedImages[imgIndex] = value;
                              const updatedHotels = [...hotels];
                              updatedHotels[hotelIndex].images = updatedImages;

                              setHotels({
                                ...hotels,
                                hotels: updatedHotels,
                              });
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
                        images: ["", "", "", "", ""],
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

              {/* Days Section */}
              <div className="my-5">
                <h4 className="text-light">Days Section</h4>
                {daysSection.map((day, dayIndex) => (
                  <div key={dayIndex} className="row gy-4 mb-4">
                    <div className="col-md-4">
                      <label className="form-label text-light">Day Title</label>
                      <input
                        type="text"
                        className="form-control"
                        value={day.title}
                        onChange={(e) =>
                          handleDaysChange(dayIndex, "title", e.target.value)
                        }
                        required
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
                        required
                      ></textarea>
                    </div>
                    <div class="col-md-4">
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
                        setFieldValue={(value) =>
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
                            <div class="col-md-3">
                              <label
                                htmlFor="region"
                                className="form-label text-light"
                              >
                                Type
                              </label>
                              <select
                                className="form-control"
                                name="type"
                                required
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
                                <option value="">Select Type</option>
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
                                required
                              ></textarea>
                            </div>
                            <div className="col-md-3 text-center">
                              {detailIndex > 0 && (
                                <button
                                  type="button"
                                  className="btn btn-lg mt-4 btn-danger w-100 px-4"
                                  onClick={() =>
                                    setDaysSection((prevState) => {
                                      const updatedDaysSection = [...prevState];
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

              {/* Notes */}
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
                    required
                  />
                </div>
                {notes?.details.map((detail, index) => (
                  <div key={index} className="row align-items-end mb-4">
                    <div className="col-md-10">
                      <label className="form-label text-light">
                        Description
                      </label>
                      <textarea
                        className="form-control"
                        placeholder="Enter term"
                        rows="1"
                        value={detail}
                        onChange={(e) =>
                          setNotes((prev) => {
                            const updatedDetails = [...prev.details];
                            updatedDetails[index] = e.target.value;
                            return { ...prev, details: updatedDetails };
                          })
                        }
                        required
                      ></textarea>
                    </div>
                    <div className="col-md-2">
                      {index > 0 && (
                        <button
                          type="button"
                          className="btn btn-danger w-100"
                          onClick={() =>
                            setNotes((prevState) => {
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
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  className="btn btn-outline-light"
                  onClick={() =>
                    setNotes((prevState) => ({
                      ...prevState,
                      details: [...prevState.details, ""],
                    }))
                  }
                >
                  Add new note
                </button>
              </div>

              {/* terms */}
              <div className="my-5">
                <h4 className="text-light fs-3 fw-semibold">Add Terms</h4>

                <div className="mb-4">
                  <label className="form-label text-light">Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Term title"
                    value={notes.title}
                    onChange={(e) =>
                      setTerms((prev) => ({
                        ...prev,
                        title: e.target.value,
                      }))
                    }
                    required
                  />
                </div>
                {terms?.details.map((detail, index) => (
                  <div key={index} className="row align-items-end mb-4">
                    <div className="col-md-10">
                      <label className="form-label text-light">
                        Description
                      </label>
                      <textarea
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
                        required
                      ></textarea>
                    </div>
                    <div className="col-md-2">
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
                    </div>
                  </div>
                ))}
                <button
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
                </button>
              </div>
              {/* Submit Button */}
              <div className="mb-4 text-end">
                <button type="submit" className="btn btn-primary ">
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
