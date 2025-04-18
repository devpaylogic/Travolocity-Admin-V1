"use client";
import Link from "next/link";
import React, { useState } from "react";
import { SnackbarProvider } from "notistack";
import CommonTable from "../../../component/CommonTable.jsx";
import { DateFormate } from "../../../component/global";
import { useRouter } from "next/navigation.js";
import DeleteModal from "../../../component/DeleteModal.jsx";
import { APITemplate } from "../../../component/API/Template.js";

const Page = () => {
  const router = useRouter();
  const [apiUrl, setApiUrl] = useState(`package/all`);
  const [packages, setPackages] = useState([]);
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
    { key: "createdAt", label: "Date" },
    { key: "title", label: "Title" },
    { key: "highlightedTitle", label: "Highlighted" },
    { key: "location", label: "Location" },
    { key: "pricing", label: "Pricing" },
    { key: "flight", label: "Flight" },
    { key: "leavingFrom", label: "Leaving from" },
    { key: "leavingOn", label: "Leaving On" },
    { key: "roomDetails.totalRoms", label: "Rooms details" },
    { key: "status", label: "Status" },
  ];

  return (
    <div className="container ">
      <SnackbarProvider />
      <DeleteModal
        title="Package"
        isOpen={showDelete}
        onClose={handleCloseDeleteModal}
        endpoint={`package/${selectToDelete}`}
      />
      <div className="page-inner px-5">
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="fw-bold ">Packages</h2>
        </div>
        <div className="my-4">
          <div className="row align-items-center g-2">
            <div className="col-md-12 text-end gap-2" align="right">
              <Link
                href="/package/create"
                className="btn btn-primary text-nowrap"
              >
                <span className="btn-label me-2">
                  <i className="fa fa-plus"></i>
                </span>
                Add Package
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
              setData={setPackages}
              // customQuery={`type=${type}&typeValue=${typeValue}&client=${client}`}
              setSeries={setSeries}
            >
              {packages?.length > 0 ? (
                packages.map((pkg, index) => {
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
                        {DateFormate(pkg?.createdAt)}
                      </td>
                      <td>{pkg?.title}</td>
                      <td>{pkg?.highlightedTitle}</td>
                      <td className="text-uppercase">{pkg?.location}</td>
                      <td className="text-nowrap">
                        {pkg?.pricing} {" / "}
                        {pkg?.unit}
                      </td>
                      <td>{pkg?.flight}</td>
                      <td>{pkg?.leavingFrom}</td>
                      <td className="text-nowrap">
                        {DateFormate(pkg?.leavingOn)}
                      </td>
                      <td>
                        {pkg?.roomDetails?.totalRooms}
                        {" / "}
                        {pkg?.roomDetails?.guestLimits}
                      </td>
                      <td>
                        <div className="form-check form-switch">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={pkg.status && pkg.status == "active"}
                            onChange={async (e) => {
                              await APITemplate(
                                "package/changeStatus",
                                "POST",
                                {
                                  id: pkg._id,
                                  status: e.target.checked
                                    ? "active"
                                    : "inactive",
                                }
                              );
                              window.location.reload();
                            }}
                            role="switch"
                            id="flexSwitchCheckDefault"
                          />
                        </div>
                        <div
                          className={`badge border-0 text-uppercase ${
                            pkg.status === "completed"
                              ? "bg-success"
                              : pkg.status === "cancelled"
                              ? "bg-danger"
                              : pkg.status === "failed"
                              ? "bg-danger"
                              : pkg.status === "reversed"
                              ? "bg-secondary"
                              : "bg-secondary"
                          } `}
                        >
                          {pkg.status}
                        </div>
                      </td>
                      <td className="text-nowrap">
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-label-info"
                            onClick={async () => {
                              router.push(`/package/edit/${pkg._id}`);
                            }}
                          >
                            <i className="fa-solid fa-pen"></i>{" "}
                          </button>
                          <button
                            type="button"
                            className="btn btn-label-danger"
                            onClick={() => handleShowDeleteModal(pkg._id)}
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
