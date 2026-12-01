import React from "react";
import Header from "../../header";
import Footer from "../../footer";
import SidebarBackend from "./sidebar";

export default function Dashboard() {
  return (
    <>
      {" "}
      <Header></Header>
      <main className="">
        <div className="container my-5">
          <div className="row">
            <div className="col-md-3">
              {/* sidebar */}
              <SidebarBackend></SidebarBackend>
              <div className="card shadow border-0">
               
              </div>
            </div>
            <div className="col-md-9 dashboard">
              {/* dashboard */}
              <div className="card shadow border-0">
                <div className="card-body d-flex justify-content-center align-items-center">
                  <h4>Welcome to admin console</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer></Footer>
    </>
  );
}
