import React, { useState, useRef, useMemo } from "react";
import Header from "../../header";
import Footer from "../../footer";
import SidebarBackend from "../common/sidebar";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { apiUrl, token } from "../http";
import { toast } from "react-toastify";
import JoditEditor from "jodit-react";

export default function CreateMember({ placeholder }) {
  const editor = useRef(null);

  const [content, setContent] = useState("");
  const [isDisable, setIsDisable] = useState(false);
  const [imageId, setImageId] = useState(null);

  const navigate = useNavigate();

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
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      job_title: "",
      linkedin_url: "",
      status: "1",
    },
  });

  const onSubmit = async (data) => {
    try {
      const res = await fetch(`${apiUrl}members`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
        body: JSON.stringify({
          ...data,
          content,
          imageId,
        }),
      });

      const result = await res.json();

      if (!res.ok || result.status !== true) {
        const message = result.errors
          ? Object.values(result.errors).flat().join("\n")
          : result.message || "Failed to create member";

        toast.error(message);
        return;
      }

      toast.success(result.message || "member added successfully");
      navigate("/admin/members");
    } catch (error) {
      console.error("Create member error:", error);
      toast.error("An error occurred while creating the member");
    }
  };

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
        const message = result.errors
          ? Object.values(result.errors).flat().join("\n")
          : result.message || "Image upload failed";

        toast.error(message);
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
                  <div className="d-flex justify-content-between">
                    <h4 className="h5">Members / Create</h4>

                    <Link to="/admin/members" className="btn btn-primary">
                      Back
                    </Link>
                  </div>

                  <hr />

                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-3">
                      <label className="form-label">Name</label>

                      <input
                        placeholder="Name"
                        type="text"
                        className={`form-control ${
                          errors.name ? "is-invalid" : ""
                        }`}
                        {...register("name", {
                          required: "The name field is required",
                        })}
                      />

                      {errors.name && (
                        <p className="invalid-feedback">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Job Title</label>

                      <input
                        placeholder="Job Title"
                        type="text"
                        className={`form-control ${
                          errors.job_title ? "is-invalid" : ""
                        }`}
                        {...register("job_title", {
                          required: "The job title field is required",
                        })}
                      />

                      {errors.job_title && (
                        <p className="invalid-feedback">
                          {errors.job_title.message}
                        </p>
                      )}
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Linkedin URL</label>

                      <input
                        placeholder="Linkedin URL"
                        type="text"
                        className={`form-control ${
                          errors.linkedin_url ? "is-invalid" : ""
                        }`}
                        {...register("linkedin_url", {
                          required: "The Linkedin URL field is required",
                        })}
                      />

                      {errors.linkedin_url && (
                        <p className="invalid-feedback">
                          {errors.linkedin_url.message}
                        </p>
                      )}
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Image</label>

                      <input
                        type="file"
                        className="form-control"
                        accept="image/*"
                        onChange={handleFile}
                        disabled={isDisable}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Status</label>

                      <select className="form-control" {...register("status")}>
                        <option value="1">Active</option>
                        <option value="0">Block</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={isDisable || isSubmitting}
                      className="btn btn-primary"
                    >
                      {isDisable
                        ? "Uploading image..."
                        : isSubmitting
                          ? "Submitting..."
                          : "Submit"}
                    </button>
                  </form>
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
