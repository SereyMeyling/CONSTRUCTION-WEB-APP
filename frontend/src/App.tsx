import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./component/page/homePage";
import About from "./component/page/aboutPage";
import ServicePage from "./component/page/servicePage";
import ProjectPage from "./component/page/projectPage";
import BlogPage from "./component/page/blogPage";
import ContactPage from "./component/page/contactPage";
import Login from "./component/BackendForm/login/login";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Dashboard from "./component/BackendForm/common/Dashboard";
import RequireAuth from "./component/RequireAuth";
import { default as ShowService } from "./component/BackendForm/services/show";
import CreateService from "./component/BackendForm/services/create";
import EditService from "./component/BackendForm/services/edit";
import ShowProject from "./component/BackendForm/project/show";
import CreateProject from "./component/BackendForm/project/create";
import EditProject from "./component/BackendForm/project/edit";

import ShowArticle from "./component/BackendForm/articles/Show";
import CreateArticle from "./component/BackendForm/articles/Create";
import EditArticle from "./component/BackendForm/articles/Edit";
import ShowTestimonial from "./component/BackendForm/testimonial/show";
import CreateTestimonial from "./component/BackendForm/testimonial/create";
import EditTestimonial from "./component/BackendForm/testimonial/edit";
import ShowMember from "./component/BackendForm/members/show";
import EditMember from "./component/BackendForm/members/edit";
import CreateMember from "./component/BackendForm/members/create";
import ServiceDetail from "./component/page/ServiceDetail";
import ProjectDetails from "./component/page/ProjectDetails";
import BlogDetails from "./component/page/BlogDetails";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home></Home>}></Route>
          <Route path="/about" element={<About></About>}></Route>
          <Route path="/service" element={<ServicePage></ServicePage>}></Route>
          <Route path="/project" element={<ProjectPage></ProjectPage>}></Route>
          <Route path="/blog" element={<BlogPage></BlogPage>}></Route>
          <Route path="/contact" element={<ContactPage></ContactPage>}></Route>
          <Route
            path="/service/:id"
            element={<ServiceDetail></ServiceDetail>}
          ></Route>
          <Route
            path="/project/:id"
            element={<ProjectDetails></ProjectDetails>}
          ></Route>
          <Route path="/blog/:id" element={<BlogDetails></BlogDetails>}></Route>

          <Route path="/admin/login" element={<Login></Login>}></Route>
          <Route
            path="/admin/dashboard"
            element={
              <RequireAuth>
                {" "}
                <Dashboard></Dashboard>
              </RequireAuth>
            }
          ></Route>
          <Route
            path="/admin/services"
            element={
              <RequireAuth>
                {" "}
                <ShowService></ShowService>
              </RequireAuth>
            }
          ></Route>
          <Route
            path="/admin/services/create"
            element={
              <RequireAuth>
                {" "}
                <CreateService></CreateService>
              </RequireAuth>
            }
          ></Route>
          <Route
            path="/admin/services/edit/:id"
            element={
              <RequireAuth>
                {" "}
                <EditService></EditService>
              </RequireAuth>
            }
          ></Route>
          <Route
            path="/admin/projects"
            element={
              <RequireAuth>
                {" "}
                <ShowProject></ShowProject>
              </RequireAuth>
            }
          ></Route>
          <Route
            path="/admin/projects/create"
            element={
              <RequireAuth>
                {" "}
                <CreateProject></CreateProject>
              </RequireAuth>
            }
          ></Route>
          <Route
            path="/admin/projects/edit/:id"
            element={
              <RequireAuth>
                {" "}
                <EditProject></EditProject>
              </RequireAuth>
            }
          ></Route>
          <Route
            path="/admin/articles"
            element={
              <RequireAuth>
                {" "}
                <ShowArticle></ShowArticle>
              </RequireAuth>
            }
          ></Route>
          <Route
            path="/admin/articles/create"
            element={
              <RequireAuth>
                {" "}
                <CreateArticle></CreateArticle>
              </RequireAuth>
            }
          ></Route>
          <Route
            path="/admin/articles/edit/:id"
            element={
              <RequireAuth>
                {" "}
                <EditArticle></EditArticle>
              </RequireAuth>
            }
          ></Route>
          <Route
            path="/admin/testimonials"
            element={
              <RequireAuth>
                {" "}
                <ShowTestimonial></ShowTestimonial>
              </RequireAuth>
            }
          ></Route>
          <Route
            path="/admin/testimonials/create"
            element={
              <RequireAuth>
                {" "}
                <CreateTestimonial></CreateTestimonial>
              </RequireAuth>
            }
          ></Route>
          <Route
            path="/admin/testimonials/edit/:id"
            element={
              <RequireAuth>
                {" "}
                <EditTestimonial></EditTestimonial>
              </RequireAuth>
            }
          ></Route>
          <Route
            path="/admin/members"
            element={
              <RequireAuth>
                {" "}
                <ShowMember></ShowMember>
              </RequireAuth>
            }
          ></Route>
          <Route
            path="/admin/members/create"
            element={
              <RequireAuth>
                {" "}
                <CreateMember></CreateMember>
              </RequireAuth>
            }
          ></Route>
          <Route
            path="/admin/members/edit/:id"
            element={
              <RequireAuth>
                {" "}
                <EditMember></EditMember>
              </RequireAuth>
            }
          ></Route>

          <Route path="/logout" element={<Login></Login>}></Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer position="top-center"></ToastContainer>
    </>
  );
}

export default App;
