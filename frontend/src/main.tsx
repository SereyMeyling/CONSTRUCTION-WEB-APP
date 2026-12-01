import React from "react";
import App from "./App";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import "../src/index.css";

import { BrowserRouter } from "react-router-dom";
import { AuthProvidor } from "./component/BackendForm/context/auth";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <AuthProvidor>
      {" "}
      <App />
    </AuthProvidor>
  </React.StrictMode>,
);
