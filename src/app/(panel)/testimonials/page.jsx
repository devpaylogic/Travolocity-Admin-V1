"use client";
import Link from "next/link";
import React, { useState } from "react";
import { SnackbarProvider } from "notistack";
import CommonTable from "../../../component/CommonTable.jsx";
import { DateFormate } from "../../../component/global";
import { useRouter } from "next/navigation.js";
import DeleteModal from "../../../component/DeleteModal.jsx";

const Page = () => {
  const router = useRouter();
  const [apiUrl, setApiUrl] = useState(`testimonial/all`);
  const [testimonials, setTestimonials] = useState([]);
  const [series, setSeries] = useState({
    currentPageNumber: 1,
    currentPageSize: 0,
  });

  const [showDelete, setIsShowDelete] = useState(false);
  const [selectToDelete, setSelectToDelete] = useState("");

  const handleShowDeleteModal = (id) => {
    setIsShowDelete("open");
    setSelectToDelete(id);
  };
  const handleCloseDeleteModal = () => {
    setIsShowDelete("none");
  };

  const headers = [
    { key: "avatar", label: "Avatar" },
    { key: "image", label: "Image" },
    { key: "name", label: "Name" },
    { key: "designation", label: "Designation" },
    { key: "createdAt", label: "Date" },
    { key: "twitterLink", label: "Twitter Link" },
    { key: "feedback", label: "Feedback" },
    { key: "ratings", label: "Ratings" },
    { key: "status", label: "Status" },
    { key: "actions", label: "Actions" },
  ];

  return (
    <div className="container ">
      <SnackbarProvider />
      <DeleteModal
        title="Testimonial"
        isOpen={showDelete}
        onClose={handleCloseDeleteModal}
        endpoint={`testimonial/${selectToDelete}`}
      />
      <div className="page-inner px-5">
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="fw-bold ">Testimonial</h2>
        </div>
        <div className="my-4">
          <div className="row align-items-center g-2">
            <div className="col-md-12 text-end gap-2" align="right">
              <Link
                href="/testimonials/create"
                className="btn btn-primary text-nowrap"
              >
                <span className="btn-label me-2">
                  <i className="fa fa-plus"></i>
                </span>
                Add Testimonial
              </Link>
            </div>
          </div>
        </div>
        <div className="my-4">
          <div
            className="card-body p-4 rounded-4"
            style={{ backgroundColor: "#212a3b" }}
          >
            <CommonTable
              apiUrl={apiUrl}
              headers={headers}
              setData={setTestimonials}
              // customQuery={`type=${type}&typeValue=${typeValue}&client=${client}`}
              setSeries={setSeries}
            >
              {testimonials?.length > 0 ? (
                testimonials.map((test, index) => {
                  const serialNumber =
                    (series.currentPageNumber - 1) * series.currentPageSize +
                    index +
                    1;
                  return (
                    <tr
                      key={index}
                      // onClick={() => setSelectedPayin(payin)}
                    >
                      <td>{serialNumber}</td>
                      <td className="text-nowrap">
                        <img
                          src={test?.avatar}
                          alt=""
                          className=""
                          style={{ maxHeight: "58px", minHeight: "50px" }}
                        />
                      </td>
                      <td className="text-nowrap">
                        <img
                          src={test?.image}
                          alt=""
                          className=""
                          style={{ maxHeight: "58px", minHeight: "50px" }}
                        />
                      </td>

                      <td className="text-nowrap">{test?.name}</td>
                      <td className="text-nowrap">{test?.designation}</td>
                      <td className="text-nowrap">
                        {DateFormate(test?.createdAt)}
                      </td>
                      <td className="text-nowrap">{test?.twitterLink}</td>
                      <td className="" style={{ minWidth: "270px" }}>
                        {test?.feedback}
                      </td>
                      <td className="text-nowrap">{test?.ratings}</td>
                      <td className="text-nowrap">{test?.status}</td>

                      <td className="text-nowrap">
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-label-info"
                            onClick={async () => {
                              router.push(`/testimonials/edit/${test?._id}`);
                            }}
                          >
                            <i className="fa-solid fa-pen"></i>{" "}
                          </button>
                          <button
                            type="button"
                            className="btn btn-label-danger"
                            onClick={() => handleShowDeleteModal(test?._id)}
                          >
                            <i className="fa fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="12" className="text-center">
                    No Data Found
                  </td>
                </tr>
              )}
            </CommonTable>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
