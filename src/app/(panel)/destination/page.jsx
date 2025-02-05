"use client";
import Link from "next/link";
import { SnackbarProvider } from "notistack";

const Page = () => {
  return (
    <div className="container ">
      <SnackbarProvider />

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
            <div className="table-responsive"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
