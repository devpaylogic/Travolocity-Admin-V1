"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { enqueueSnackbar, SnackbarProvider } from "notistack";
import { APITemplate } from "../../../../component/API/Template";

export default function SEODetail({ params }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [seoTitle, setSeoTitle] = useState("");
  const [pageTitle, setPageTitle] = useState("");
  const [seoKeywords, setSeoKeywords] = useState("");
  const [canonicalUrl, setCanonicalUrl] = useState("");
  const [seoDescription, setSeoDescription] = useState("");

  const handleSubmit = async () => {
    setLoading(true);
    if (!seoTitle || !seoDescription || !seoKeywords) {
      setLoading(false);
      enqueueSnackbar("Please fill all the required fields", {
        variant: "warning",
      });
      return;
    }

    let formData = new FormData();
    formData.append("slug", params.slug);
    formData.append("pageTitle", pageTitle);
    formData.append("seoTitle", seoTitle);
    formData.append("seoDescription", seoDescription);
    formData.append("seoKeywords", seoKeywords);
    formData.append("canonicalURL", canonicalUrl);

    const response = await APITemplate("seo/setSEO", "POST", formData);
    if (response.success == true) {
      setLoading(false);
      enqueueSnackbar(response.message, {
        variant: "success",
      });
    } else {
      setLoading(false);
      enqueueSnackbar(response.message, {
        variant: "error",
      });
    }
  };

  const getData = async () => {
    const response = await APITemplate("seo/" + params.slug, "GET");
    if (response.success == false) {
      return router.push("/404");
    }
    setSeoKeywords(response?.data?.seoKeywords);
    setSeoDescription(response?.data?.seoDescription);
    setSeoTitle(response?.data?.seoTitle);
    setPageTitle(response?.data?.pageTitle);
    setCanonicalUrl(response?.data?.canonicalURL);
  };

  useEffect(() => {
    getData();
  }, []);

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
            className="card shadow-lg p-5 m-0"
            style={{ backgroundColor: "#2c2c2c", color: "#fff" }}
          >
            <div className="row gy-3 justify-content-center">
              <div className="col-md-6">
                <div className="d-flex flex-column gap-2 w-100">
                  <div className="fs-5 w-250 text-nowrap">Page Title</div>
                  <input
                    type="text"
                    onChange={(e) => setPageTitle(e.target.value)}
                    placeholder="Enter Page Title"
                    value={pageTitle}
                    className="form-control "
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex flex-column gap-2 w-100">
                  <div className="fs-5 w-250 text-nowrap">Seo Title</div>
                  <input
                    type="text"
                    onChange={(e) => setSeoTitle(e.target.value)}
                    placeholder="Enter SEO Title"
                    value={seoTitle}
                    className="form-control "
                  />
                </div>
              </div>
              <div className="col-md-12">
                <div className="d-flex flex-column gap-2 w-100">
                  <div className="fs-5 w-250 text-nowrap">Canonical Url</div>
                  <input
                    type="text"
                    onChange={(e) => setCanonicalUrl(e.target.value)}
                    placeholder="Enter Canonical URL"
                    value={canonicalUrl}
                    className="form-control "
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex flex-column gap-2 w-100">
                  <div className="fs-5 w-250 text-nowrap">Seo Keywords</div>
                  <textarea
                    onChange={(e) => setSeoKeywords(e.target.value)}
                    placeholder="Enter SEO Keywords"
                    value={seoKeywords}
                    className="form-control "
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex flex-column gap-2 w-100">
                  <div className="fs-5 w-250 text-nowrap">Seo Description</div>
                  <textarea
                    onChange={(e) => setSeoDescription(e.target.value)}
                    placeholder="Enter SEO Description"
                    value={seoDescription}
                    className="form-control "
                  />
                </div>
              </div>
              <div className="pt-5 d-flex align-items-center justify-content-end">
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="btn btn-lg btn-primary"
                >
                  {loading && (
                    <span className="spinner-border spinner-border-sm"></span>
                  )}
                  Set SEO Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
