"use client";
import Link from "next/link.js";
import { usePathname } from "next/navigation.js";
import { useEffect, useState } from "react";
import { useUser } from "../context/UserContext";

function Sidebar() {
  const { user } = useUser();
  const [adminData, setAdminData] = useState(null);
  useEffect(() => {
    if (user) {
      setAdminData(user);
    }
  }, [user]);

  const pathname = usePathname();
  useEffect(() => {
    import("./main.js");
    import("bootstrap/js/src/collapse.js");
  }, []);

  const isActive = (url) => pathname === url;

  return (
    <div className="sidebar" data-background-color="dark">
      <div className="sidebar-logo">
        <div className="logo-header" data-background-color="dark">
          <a href="/" className="logo">
            <img
              src="/img/logo.png"
              alt="navbar brand"
              className="navbar-brand"
              height="35"
            />
          </a>
          <button
            className="navbar-toggler sidenav-toggler ms-auto"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="collapse"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon">
              <i className="gg-menu-right"></i>
            </span>
          </button>
          <button className="topbar-toggler more">
            <i className="icon-options-vertical"></i>
          </button>
          <div className="nav-toggle">
            <button className="btn btn-toggle toggle-sidebar">
              <i className="gg-menu-right"></i>
            </button>
            <button className="btn btn-toggle sidenav-toggler">
              <i className="gg-menu-left"></i>
            </button>
          </div>
        </div>
      </div>
      <div className="sidebar-wrapper ">
        <div className="sidebar-content">
          <ul className="nav nav-secondary mt-0">
            {/* {checkpermission(adminData?.access, "blog", "list") && ( */}
            <>
              <li
                className={`nav-item ${isActive("/landing") ? "active" : ""}`}
              >
                <Link href="/landing">
                  <i className="fas fa-chart-pie"></i>
                  <p>Landing Page</p>
                </Link>
              </li>
              <li
                className={`nav-item ${
                  isActive("/destination") ? "active" : ""
                }`}
              >
                <Link href="/destination">
                  <i className="fas fa-chart-pie"></i>
                  <p>Destinations</p>
                </Link>
              </li>{" "}
              <li
                className={`nav-item ${isActive("/package") ? "active" : ""}`}
              >
                <Link href="/package">
                  <i className="fas fa-chart-pie"></i>
                  <p>Packages</p>
                </Link>
              </li>
              <li
                className={`nav-item ${
                  isActive("/experiences") ? "active" : ""
                }`}
              >
                <Link href="/experiences">
                  <i className="fas fa-chart-pie"></i>
                  <p>Experiences</p>
                </Link>
              </li>
              <li
                className={`nav-item ${
                  isActive("/testimonials") ? "active" : ""
                }`}
              >
                <Link href="/testimonials">
                  <i className="fas fa-chart-pie"></i>
                  <p>Testimonials</p>
                </Link>
              </li>
              <li
                className={`nav-item ${
                  isActive("/privacy-policies") ? "active" : ""
                }`}
              >
                <Link href="/privacy-policies">
                  <i className="fas fa-chart-pie"></i>
                  <p>Privacy Policies</p>
                </Link>
              </li>
              <li className={`nav-item ${isActive("/refund") ? "active" : ""}`}>
                <Link href="/refund">
                  <i className="fas fa-chart-pie"></i>
                  <p>Refund Policies</p>
                </Link>
              </li>
              <li
                className={`nav-item ${
                  isActive("/terms-of-use") ? "active" : ""
                }`}
              >
                <Link href="/terms-of-use">
                  <i className="fas fa-chart-pie"></i>
                  <p>Terms of use</p>
                </Link>
              </li>
              <li
                className={`nav-item ${
                  isActive("/site-settings") ? "active" : ""
                }`}
              >
                <Link href="/site-settings">
                  <i className="fas fa-chart-pie"></i>
                  <p>Site settings</p>
                </Link>
              </li>
              <li className={`nav-item ${isActive("/refund") ? "active" : ""}`}>
                <Link href="/contact">
                  <i className="fas fa-chart-pie"></i>
                  <p>Contacts</p>
                </Link>
              </li>
            </>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
