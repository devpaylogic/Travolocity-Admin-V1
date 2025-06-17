"use client";
import { APITemplate } from "../../../component/API/Template";
import CommonTable from "../../../component/CommonTable";
import { DateFormate } from "../../../component/global";
import { useEffect, useState } from "react";

export default function ContactPage() {
  const apiUrl = "contact/getAllActive";
  const [contactData, setContactData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedContact, setSelectedContact] = useState(false);
  const [series, setSeries] = useState({
    currentPageNumber: 1,
    currentPageSize: 0,
  });

  const headers = [
    { key: "createdAt", label: "Date" },
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "message", label: "Message" },
    { key: "packageSlug", label: "Package" },
  ];

  const handleDelete = async (id) => {
    setLoading(true);
    await APITemplate(`contact/${id}`, "DELETE");
    getContacts();
    setLoading(false);
  };

  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.js");
  }, []);
  return (
    <>
      <div className="container ">
        <div className="page-inner px-md-5 mt-3">
          <div className="d-flex justify-content-between align-items-center">
            <h2 className="fw-bold ">Contacts</h2>
          </div>

          <div
            className="d-none d-md-block card-body p-4 my-4 rounded-4"
            style={{ backgroundColor: "#212a3b" }}
          >
            <CommonTable
              apiUrl={apiUrl}
              headers={headers}
              setData={setContactData}
              setSeries={setSeries}
            >
              {contactData?.data?.length > 0 ? (
                contactData?.data.map((contact, index) => {
                  const serialNumber =
                    (series.currentPageNumber - 1) * series.currentPageSize +
                    index +
                    1;
                  return (
                    <tr
                      key={contact._id}
                      onClick={() => setSelectedContact(contact)}
                      data-bs-toggle="offcanvas"
                      data-bs-target="#offcanvasContact"
                      className="cursor-pointer text-info"
                    >
                      <td>{serialNumber}</td>
                      <td className="text-nowrap">
                        {DateFormate(contact.createdAt)}
                      </td>
                      <td>{contact.name}</td>
                      <td>{contact.email}</td>
                      <td>{contact.message}</td>
                      <td>{contact.packageSlug}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No Data Found
                  </td>
                </tr>
              )}
            </CommonTable>
          </div>
        </div>
      </div>
    </>
  );
}
