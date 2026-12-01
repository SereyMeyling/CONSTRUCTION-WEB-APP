import React, { useState, useRef, useMemo, useEffect } from "react";
import Header from "../../header";
import Footer from "../../footer";
import SidebarBackend from "../common/sidebar";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { apiUrl, fileUrl, token } from "../http";
import { toast } from "react-toastify";
import JoditEditor from "jodit-react";

export default function EditProject({ placeholder }) {
  const editor = useRef(null);

  const [content, setContent] = useState("");
  const [project, setProject] = useState(null);
  const [imageId, setImageId] = useState(null);
  const [isDisable, setIsDisable] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const { id } = useParams();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const config = useMemo(
    () => ({
      readonly: false,
      placeholder: placeholder || "Content",
    }),
    [placeholder],
  );

  // Load project data
  useEffect(() => {
    const fetchProject = async () => {
      try {
        setIsLoading(true);

        const res = await fetch(`${apiUrl}projects/${id}`, {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token()}`,
          },
        });

        const result = await res.json();

        if (!res.ok || result.status !== true || !result.data) {
          throw new Error(result.message || "Failed to load project");
        }

        const data = result.data;

        setProject(data);
        setContent(data.content || "");

        reset({
          title: data.title || "",
          slug: data.slug || "",
          short_desc: data.short_desc || "",
          status: String(data.status ?? 1),
          construction_type: data.construction_type || "",
          location: data.location || "",
          sector: data.sector || "",
        });
      } catch (error) {
        console.error("Fetch project error:", error);
        toast.error(error.message || "Cannot load project");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchProject();
    } else {
      setIsLoading(false);
      toast.error("Project ID is missing");
    }
  }, [id, reset]);

  // Update project
  const onSubmit = async (data) => {
    try {
      const newData = {
        ...data,
        content,
        imageId,
      };

      const res = await fetch(`${apiUrl}projects/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
        body: JSON.stringify(newData),
      });

      const result = await res.json();

      if (!res.ok || result.status !== true) {
        const errorMessage = result.errors
          ? Object.values(result.errors).flat().join("\n")
          : result.message || "Failed to update project";

        toast.error(errorMessage);
        return;
      }

      toast.success(result.message || "Project updated successfully");

      navigate("/admin/projects");
    } catch (error) {
      console.error("Update project error:", error);
      toast.error("An error occurred while updating the project");
    }
  };

  // Upload new project image
  const handleFile = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    setIsDisable(true);

    try {
      const res = await fetch(`${apiUrl}temp-images`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
        body: formData,
      });

      const result = await res.json();

      if (!res.ok || result.status !== true) {
        const errorMessage = result.errors
          ? Object.values(result.errors).flat().join("\n")
          : result.message || "Image upload failed";

        toast.error(errorMessage);
        return;
      }

      setImageId(result.data.id);
      toast.success("Image uploaded successfully");
    } catch (error) {
      console.error("Image upload error:", error);
      toast.error("Failed to upload image");
    } finally {
      setIsDisable(false);
    }
  };

  return (
    <>
      <Header />

      <main>
        <div className="container my-5">
          <div className="row">
            <div className="col-md-3">
              <SidebarBackend />
            </div>

            <div className="col-md-9">
              <div className="card shadow border-0">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <h4 className="h5">Projects / Edit</h4>

                    <Link to="/admin/projects" className="btn btn-primary">
                      Back
                    </Link>
                  </div>

                  <hr />

                  {isLoading ? (
                    <p>Loading project...</p>
                  ) : !project ? (
                    <div className="alert alert-danger">
                      Project could not be loaded. Please check the project ID
                      and API response.
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)}>
                      {/* Title */}
                      <div className="mb-3">
                        <label className="form-label">Title</label>

                        <input
                          type="text"
                          className={`form-control ${
                            errors.title ? "is-invalid" : ""
                          }`}
                          {...register("title", {
                            required: "The title field is required",
                          })}
                        />

                        {errors.title && (
                          <p className="invalid-feedback">
                            {errors.title.message}
                          </p>
                        )}
                      </div>

                      {/* Slug */}
                      <div className="mb-3">
                        <label className="form-label">Slug</label>

                        <input
                          type="text"
                          className={`form-control ${
                            errors.slug ? "is-invalid" : ""
                          }`}
                          {...register("slug", {
                            required: "The slug field is required",
                          })}
                        />

                        {errors.slug && (
                          <p className="invalid-feedback">
                            {errors.slug.message}
                          </p>
                        )}
                      </div>

                      {/* Location and Construction Type */}
                      <div className="row">
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">Location</label>

                            <input
                              type="text"
                              className={`form-control ${
                                errors.location ? "is-invalid" : ""
                              }`}
                              placeholder="Location"
                              {...register("location", {
                                required: "The location field is required",
                              })}
                            />

                            {errors.location && (
                              <p className="invalid-feedback">
                                {errors.location.message}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Construction Type
                            </label>

                            <select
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

                      {/* Sector and Status */}
                      <div className="row">
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">Sector</label>

                            <select
                              className="form-control"
                              {...register("sector")}
                            >
                              <option value="">Sector</option>
                              <option value="Health">Health</option>
                              <option value="Education">Education</option>
                              <option value="Corporate">Corporate</option>
                              <option value="Housing">Housing</option>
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
                            <label className="form-label">Status</label>

                            <select
                              className="form-control"
                              {...register("status")}
                            >
                              <option value="1">Active</option>
                              <option value="0">Block</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Short Description */}
                      <div className="mb-3">
                        <label className="form-label">Short Description</label>

                        <textarea
                          className="form-control"
                          rows={4}
                          {...register("short_desc")}
                        />
                      </div>

                      {/* Content */}
                      <div className="mb-3">
                        <label className="form-label">Content</label>

                        <JoditEditor
                          ref={editor}
                          value={content}
                          config={config}
                          tabIndex={1}
                          onBlur={(newContent) => setContent(newContent)}
                        />
                      </div>

                      {/* Image */}
                      <div className="mb-3">
                        <label className="form-label">
                          Replace Image (optional)
                        </label>

                        <input
                          type="file"
                          className="form-control"
                          accept="image/*"
                          onChange={handleFile}
                          disabled={isDisable}
                        />
                      </div>

                      {/* Current Image */}
                      <div className="pb-3">
                        {project.image && (
                          <div>
                            <p>Current image:</p>

                            <img
                              src={`${fileUrl}uploads/projects/small/${project.image}`}
                              alt={project.title || "Project image"}
                              style={{
                                maxWidth: "200px",
                                height: "auto",
                                objectFit: "cover",
                              }}
                            />
                          </div>
                        )}
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isDisable || isSubmitting}
                      >
                        {isSubmitting
                          ? "Updating..."
                          : isDisable
                            ? "Uploading image..."
                            : "Update"}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
