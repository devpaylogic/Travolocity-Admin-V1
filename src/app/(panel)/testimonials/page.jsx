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
  const [apiUrl, setApiUrl] = useState(`experience/all`);
  const [experiences, setExperiences] = useState([]);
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
    { key: "image", label: "Image" },
    { key: "createdAt", label: "Date" },
    { key: "name", label: "Name" },
    { key: "destination", label: "Destination" },
    { key: "gallerySection.title", label: "Gallery Title" },
    { key: "gallerySection.highlightedTitle", label: "Highlighted title" },
    { key: "destinationSection.title", label: "Destination Title" },
    { key: "destinationSection.highlightedTitle", label: "Highlighted title" },
    { key: "packageSection.title", label: "Package Title" },
    { key: "packageSection.highlightedTitle", label: "Highlighted title" },
    { key: "status", label: "Status" },
    { key: "actions", label: "Actions" },
  ];

  return (
    <div className="container ">
      <SnackbarProvider />
      <DeleteModal
        title="Experience"
        isOpen={showDelete}
        onClose={handleCloseDeleteModal}
        endpoint={`experience/${selectToDelete}`}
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
              setData={setExperiences}
              // customQuery={`type=${type}&typeValue=${typeValue}&client=${client}`}
              setSeries={setSeries}
            >
              {experiences?.length > 0 ? (
                experiences.map((exp, index) => {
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
                          src={exp.image}
                          alt=""
                          className=""
                          style={{ maxHeight: "58px", minHeight: "50px" }}
                        />
                      </td>
                      <td className="text-nowrap">
                        {DateFormate(exp.createdAt)}
                      </td>
                      <td className="text-nowrap">{exp.title}</td>
                      <td className="text-nowrap">{exp.slug}</td>
                      <td className="text-nowrap">
                        {exp.gallerySection.title}
                      </td>
                      <td className="text-nowrap">
                        {exp.gallerySection.highlightedTitle}
                      </td>
                      <td className="text-nowrap">
                        {exp.destinationSection.title}
                      </td>
                      <td className="text-nowrap">
                        {exp.destinationSection.highlightedTitle}
                      </td>
                      <td className="text-nowrap">
                        {exp.packageSection.title}
                      </td>
                      <td className="text-nowrap">
                        {exp.packageSection.highlightedTitle}
                      </td>
                      <td className="text-nowrap">{exp.status}</td>

                      <td className="text-nowrap">
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-label-info"
                            onClick={async () => {
                              router.push(`/experiences/edit/${exp._id}`);
                            }}
                          >
                            <i className="fa-solid fa-pen"></i>{" "}
                          </button>
                          <button
                            type="button"
                            className="btn btn-label-danger"
                            onClick={() => handleShowDeleteModal(exp._id)}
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
