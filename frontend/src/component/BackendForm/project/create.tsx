import React, { useState, useRef, useMemo } from "react";
import Header from "../../header";
import Footer from "../../footer";
import SidebarBackend from "../common/sidebar";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { apiUrl, token } from "../http";
import { toast } from "react-toastify";
import JoditEditor from "jodit-react";

export default function CreateProject({ placeholder }) {
  const editor = useRef(null);
  const [content, setContent] = useState("");
  const [isDisable, setIsDisable] = useState(false);
  const [imageId, setImageId] = useState(null);

  const config = useMemo(
    () => ({
      readonly: false,
      placeholder: placeholder || "Content",
    }),
    [placeholder],
  );
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const naviagate = useNavigate();

  const onSubmit = async (data) => {
    setIsDisable(true);

    try {
      const newData = {
        ...data,
        content,
        imageId,
      };

      console.log("Project data:", newData);

      const res = await fetch(apiUrl + "projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
        body: JSON.stringify(newData),
      });

      const result = await res.json();

      console.log("Create project response:", result);

      if (res.ok && result.status === true) {
        toast.success(
          result.message || result.errors || "Project added successfully",
        );

        naviagate("/admin/projects");
        return;
      }

      if (result.errors) {
        Object.values(result.errors)
          .flat()
          .forEach((message) => {
            toast.error(String(message));
          });
      } else {
        toast.error(result.message || "Failed to create project");
      }
    } catch (error) {
      console.error("Create project error:", error);
      toast.error("Cannot create project. Please try again.");
    } finally {
      setIsDisable(false);
    }
  };

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);
    setIsDisable(true);

    try {
      const res = await fetch(apiUrl + "temp-images", {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
        body: formData,
      });

      const result = await res.json();
      console.log("Project image upload:", result);

      if (!res.ok || result.status !== true) {
        toast.error(
          result.errors?.image?.[0] || result.message || "Image upload failed",
        );
        return;
      }

      const uploadedId = result.data?.id ?? result.imageId;

      if (!uploadedId) {
        toast.error("Image ID was not returned.");
        return;
      }

      setImageId(uploadedId);
      toast.success("Image uploaded successfully");
    } catch (error) {
      console.error("Image upload error:", error);
      toast.error("Cannot upload image.");
    } finally {
      setIsDisable(false);
    }
  };

  return (
    <>
      <Header></Header>
      <main className="">
        <div className="container my-5">
          <div className="row">
            <div className="col-md-3">
              {/* sidebar */}
              <SidebarBackend></SidebarBackend>
            </div>
            <div className="col-md-9">
              {/* dashboard */}
              <div className="card shadow border-0">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between">
                    <h4 className="h5">Projects/Create</h4>
                    <Link to="/admin/projects" className="btn btn-primary">
                      Back
                    </Link>
                  </div>
                  <hr />
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Title
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("title", {
                          required: "The title field is required",
                        })}
                      />
                      {errors.title && (
                        <p className="invalid-feedback">
                          {errors.title?.message}
                        </p>
                      )}
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Slug
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("slug", {
                          required: "The slug field is required",
                        })}
                      />
                      {errors.slug && (
                        <p className="invalid-feedback">
                          {errors.slug?.message}
                        </p>
                      )}
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label htmlFor="" className="form-label">
                            Location
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Location"
                            {...register("location", {
                              required: "The Location field is required",
                            })}
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="mb-3">
                          <label htmlFor="" className="form-label">
                            Construction Type
                          </label>
                          <select
                            id=""
                            className="form-control"
                            {...register("construction_type")}
                          >
                            <option value="">Construction Type</option>
                            <option value="Residential construction">
                              Residential construction
                            </option>
                            <option value="Commercial construction">
                              Commercial construction
                            </option>
                            <option value="Industrial construction">
                              Industrial construction
                            </option>
                            <option value="Infrastructure construction">
                              Infrastructure construction
                            </option>
                            <option value="Retail Construction">
                              Retail Construction
                            </option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label htmlFor="" className="form-label">
                            Sector
                          </label>
                          <select
                            id=""
                            className="form-control"
                            {...register("sector")}
                          >
                            <option value="">Sector</option>
                            <option value="Health">Health</option>
                            <option value="Education">Education</option>
                            <option value="Corporate">Corporate</option>
                            <option value="Commercial Retail">
                              Commercial Retail
                            </option>
                            <option value="Logistics and Storage">
                              Logistics and Storage
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label htmlFor="" className="form-label">
                            Status
                          </label>
                          <select
                            id=""
                            className="form-control"
                            {...register("status")}
                          >
                            <option value="1">Active</option>
                            <option value="0">Block</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Short Description
                      </label>
                      <textarea
                        id=""
                        className="form-control"
                        rows={4}
                        {...register("short_desc")}
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Content
                      </label>
                      <JoditEditor
                        ref={editor}
                        value={content}
                        config={config}
                        tabIndex={1}
                        onBlur={(newContent) => setContent(newContent)}
                        onChange={(newContent) => {}}
                      ></JoditEditor>
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Image
                      </label>
                      <br />
                      <input type="file" onChange={handleFile} />
                    </div>

                    <button disabled={isDisable} className="btn btn-primary">
                      Submit
                    </button>
                  </form>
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
