"use client";
import Link from "next/link";
import { SnackbarProvider } from "notistack";
import CommonTable from "../../../component/CommonTable.jsx";
import { DateFormate } from "../../../component/global";
import { useState } from "react";
import parse from "html-react-parser";
import { useRouter } from "next/navigation.js";
import DeleteModal from "../../../component/DeleteModal.jsx";

const Page = () => {
  const router = useRouter();
  const [apiUrl, setApiUrl] = useState(`destination/all`);
  const [destinations, setDestinations] = useState([]);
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
    { key: "name", label: "Name" },
    { key: "slug", label: "slug" },
    { key: "region", label: "Region" },
    { key: "heroSection.title", label: "Hero1 title" },
    { key: "heroSection.description", label: "Hero1 Description" },
    { key: "aboutSection.title", label: "About title" },
    { key: "aboutSection.description", label: "About Description" },
    { key: "status", label: "Status" },
    { key: "actions", label: "Actions" },
  ];

  return (
    <div className="container ">
      <SnackbarProvider />
      <DeleteModal
        title="Destination"
        isOpen={showDelete}
        onClose={handleCloseDeleteModal}
        endpoint={`destination/${selectToDelete}`}
      />
      <div className="page-inner px-5">
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="fw-bold ">Destination</h2>
        </div>
        <div className="my-4">
          <div className="row align-items-center g-2">
            <div className="col-md-12 text-end gap-2" align="right">
              <Link
                href={"/destination/create"}
                className="btn btn-primary text-nowrap"
              >
                <span className="btn-label me-2">
                  <i className="fa fa-plus"></i>
                </span>
                Add Destination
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
              setData={setDestinations}
              // customQuery={`type=${type}&typeValue=${typeValue}&client=${client}`}
              setSeries={setSeries}
            >
              {destinations?.length > 0 ? (
                destinations.map((dest, index) => {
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
                        {DateFormate(dest.createdAt)}
                      </td>
                      <td>{dest.name}</td>
                      <td>{dest.slug}</td>
                      <td className="text-uppercase">{dest?.region}</td>
                      <td className="text-nowrap">
                        {dest?.heroSection[0].title}
                      </td>
                      <td className="text-nowrap">
                        {dest?.heroSection[0].description}
                      </td>
                      <td>{dest?.aboutSection.title}</td>
                      <td className="text-nowrap truncate-title ">
                        {parse(dest?.aboutSection.description)}
                      </td>
                      <td>
                        <div
                          className={`badge border-0 text-uppercase ${
                            dest.status === "completed"
                              ? "bg-success"
                              : dest.status === "cancelled"
                              ? "bg-danger"
                              : dest.status === "failed"
                              ? "bg-danger"
                              : dest.status === "reversed"
                              ? "bg-secondary"
                              : "bg-secondary"
                          } `}
                        >
                          {dest.status}
                        </div>
                      </td>
                      <td className="text-nowrap">
                        <div className="d-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-label-info"
                            onClick={async () => {
                              router.push(`/destination/edit/${dest._id}`);
                            }}
                          >
                            <i className="fa-solid fa-pen"></i>{" "}
                          </button>
                          <button
                            type="button"
                            className="btn btn-label-danger"
                            onClick={() => handleShowDeleteModal(dest._id)}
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
