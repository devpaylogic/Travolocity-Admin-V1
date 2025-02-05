"use client";
import * as Yup from "yup";
import { useFormik } from "formik";
import { Modal } from "react-bootstrap";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SnackbarProvider, enqueueSnackbar } from "notistack";
// import { businessCategories, states } from "@/utils/clients";
// import FileUpload from "@/component/API/FileUpload";
// import { handleCopy } from "@/component/global";
import { APITemplate } from "../../../component/API/Template";
import FileUpload from "../../../component/API/FileUpload";
import { handleCopy } from "../../../component/global";

const Page = () => {
  const [balanceModalOpen, setBalanceModalOpen] = useState("none");
  const [clientData, setClientData] = useState([]);
  const [selectedClient, setSelectedClient] = useState({});

  const handleCloseBalanceModal = () => {
    setBalanceModalOpen("none");
  };

  const getClientData = async () => {
    const response = await APITemplate("client/getAll", "GET");

    setClientData(response.data);
  };

  const transformToJson = async (clientId) => {
    const response = await APITemplate("client/transformToJson", "POST", {
      clientId,
    });

    if (response.success == true) {
      enqueueSnackbar(response.message, {
        variant: "success",
      });
    } else {
      enqueueSnackbar(response.message, {
        variant: "error",
      });
    }
  };

  useEffect(() => {
    const getData = async () => {
      await getClientData();
    };

    getData();

    import("bootstrap/js/src/offcanvas.js");
  }, []);

  return (
    <div className="container ">
      <SnackbarProvider />

      <div className="page-inner px-5">
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="fw-bold ">Clients</h2>
        </div>
        <div className="my-4">
          <div className="row align-items-center g-2">
            <div className="col-md-12 text-end gap-2" align="right">
              <button
                className="btn btn-primary text-nowrap"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasBeneficiaryAddClient"
                aria-controls="offcanvasBeneficiaryAddClient"
              >
                <span className="btn-label me-2">
                  <i className="fa fa-plus"></i>
                </span>
                Add Client
              </button>
            </div>
          </div>
        </div>
        <div className="my-4">
          <div
            className="card-body p-4 rounded-4"
            style={{ backgroundColor: "#212a3b" }}
          >
            <div className="table-responsive">
              <table
                id="dataTables"
                className="display table-select table table-striped table-hover"
              >
                <thead>
                  <tr>
                    <th
                      className="text-nowrap"
                      data-bs-toggle="offcanvas"
                      data-bs-target="#offcanvasKYCDetails"
                      aria-controls="offcanvasKYCDetails"
                    >
                      Sr
                    </th>
                    <th className="text-nowrap">Name</th>
                    <th className="text-nowrap">Type</th>
                    <th className="text-nowrap">Phone</th>
                    <th className="text-nowrap">Email</th>
                    <th className="text-nowrap">Business Name</th>
                    <th className="text-nowrap">Status</th>
                    <th className="text-nowrap">Action</th>
                  </tr>
                </thead>
                <tfoot>
                  <tr>
                    <th className="text-nowrap">Sr</th>
                    <th className="text-nowrap">Name</th>
                    <th className="text-nowrap">Type</th>
                    <th className="text-nowrap">Phone</th>
                    <th className="text-nowrap">Email</th>
                    <th className="text-nowrap">Business Name</th>
                    <th className="text-nowrap">Status</th>
                    <th className="text-nowrap">Action</th>
                  </tr>
                </tfoot>
                <tbody>
                  {clientData && clientData.length > 0 ? (
                    clientData.map((client, index) => {
                      return (
                        <tr
                          key={index}
                          onClick={() => setSelectedClient(client)}
                        >
                          <td>{index + 1}</td>
                          <td className="text-white">{client.username}</td>
                          <td>{client?.contactType}</td>
                          <td> {client.phone} </td>
                          <td>{client.email}</td>
                          <td>
                            {client?.businessInfo?.name
                              ? client?.businessInfo?.name
                              : "-"}
                          </td>
                          <td>{client.status}</td>
                          <td>
                            <div className="d-flex justify-content-start gap-2">
                              <button
                                className="btn btn-sm btn-warning text-nowrap"
                                data-bs-toggle="offcanvas"
                                data-bs-target="#offcanvasBusiness"
                                aria-controls="offcanvasBusiness"
                              >
                                Business
                              </button>
                              <button
                                className="btn btn-sm btn-warning text-nowrap"
                                data-bs-toggle="offcanvas"
                                data-bs-target="#offcanvasBankDetails"
                                aria-controls="offcanvasBankDetails"
                              >
                                Bank Details
                              </button>
                              <button
                                className="btn btn-sm btn-warning text-nowrap"
                                data-bs-toggle="offcanvas"
                                data-bs-target="#offcanvasAdminBankDetails"
                                aria-controls="offcanvasAdminBankDetails"
                              >
                                Admin Bank Details
                              </button>
                              <button
                                className="btn btn-sm btn-primary text-nowrap"
                                data-bs-toggle="offcanvas"
                                data-bs-target="#offcanvasKYCDetails"
                                aria-controls="offcanvasKYCDetails"
                              >
                                KYC
                              </button>
                              <button
                                className="btn btn-sm btn-primary text-nowrap"
                                data-bs-toggle="offcanvas"
                                data-bs-target="#offcanvasKYBDetails"
                                aria-controls="offcanvasKYBDetails"
                              >
                                KYB
                              </button>
                              {client.status != "pending" && (
                                <>
                                  <button
                                    className="btn btn-sm btn-primary text-nowrap"
                                    data-bs-toggle="offcanvas"
                                    data-bs-target="#offcanvasService"
                                    aria-controls="offcanvasService"
                                  >
                                    Service
                                  </button>
                                  {client?.payin?.status == "active" && (
                                    <button
                                      className="btn btn-sm btn-primary text-nowrap"
                                      data-bs-toggle="offcanvas"
                                      data-bs-target="#offcanvasPayinService"
                                      aria-controls="offcanvasPayinService"
                                    >
                                      Payin
                                    </button>
                                  )}
                                  {client?.payout?.status == "active" && (
                                    <button
                                      className="btn btn-sm btn-primary text-nowrap"
                                      data-bs-toggle="offcanvas"
                                      data-bs-target="#offcanvasPayoutService"
                                      aria-controls="offcanvasPayoutService"
                                    >
                                      Payout
                                    </button>
                                  )}

                                  {(client?.payout?.status == "active" ||
                                    client?.payin?.status == "active") && (
                                    <button
                                      className="btn btn-sm btn-primary text-nowrap"
                                      onClick={() =>
                                        transformToJson(client._id)
                                      }
                                    >
                                      <i className="fa-solid fa-plus me-2"></i>
                                      Generate Json
                                    </button>
                                  )}
                                  <button
                                    className="btn btn-sm btn-primary text-nowrap"
                                    onClick={() => setBalanceModalOpen("open")}
                                  >
                                    <i className="fa-solid fa-plus me-2"></i>
                                    Add balance
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="7" className="text-center">
                        No Data Found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
