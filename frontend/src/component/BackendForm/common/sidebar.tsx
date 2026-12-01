import React, { useContext } from "react";
import { AuthContext } from "../context/auth";

export default function SidebarBackend() {
  const { logout } = useContext(AuthContext);
  return (
    <>
      <div className="card shadow border-0">
        <div className="card-body p-4 ">
          <h4>Sidebar</h4>
          <br />
          <ul>
            <li>
              <a href="/admin/dashboard">Dashboard</a>
            </li>
            <hr />
            <li>
              <a href="/admin/services">Services</a>
            </li>
            <hr />
            <li>
              <a href="/admin/projects">Projects</a>
            </li>
            <hr />
            <li>
              <a href="/admin/articles">Articles</a>
            </li>
            <hr />
            <li>
              <a href="/admin/testimonials">Testimonials</a>
            </li>
            <hr />
            <li>
              <a href="/admin/members">Member</a>
            </li>
            <hr />
            <li>
              <button onClick={logout} className="btn btn-primary btn-sm mt-2">
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
