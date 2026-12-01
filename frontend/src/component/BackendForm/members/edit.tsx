import React, { useState, useRef, useMemo, useEffect } from "react";
import Header from "../../header";
import Footer from "../../footer";
import SidebarBackend from "../common/sidebar";
import { Link, useNavigate, useParams } from "react-router-dom";
import JoditEditor from "jodit-react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { apiUrl, token, fileUrl } from "../http";

export default function EditMember({ placeholder }) {
  const editor = useRef(null);

  const { id } = useParams();
  const navigate = useNavigate();

  const [content, setContent] = useState("");
  const [member, setmember] = useState(null);
  const [isDisable, setIsDisable] = useState(false);
  const [imageId, setImageId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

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
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  // Load existing member
  useEffect(() => {
    const fetchmember = async () => {
      try {
        setIsLoading(true);

        const res = await fetch(`${apiUrl}members/${id}`, {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token()}`,
          },
        });

        const result = await res.json();

        if (!res.ok || result.status !== true || !result.data) {
          throw new Error(result.message || "Failed to load member");
        }

        const data = result.data;

        setmember(data);
        setContent(data.content || "");

        reset({
          name: data.name || "",
          job_title: data.job_title || "",
          linkedin_url: data.linkedin_url || "",
          status: String(data.status ?? 1),
        });
      } catch (error) {
        console.error("Fetch member error:", error);
        toast.error(error.message || "Cannot load member");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchmember();
    } else {
      setIsLoading(false);
      toast.error("member ID is missing");
    }
  }, [id, reset]);

  // Update member
  const onSubmit = async (data) => {
    try {
      const res = await fetch(`${apiUrl}members/${id}`, {
        method: "PUT",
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
          : result.message || "Failed to update member";

        toast.error(message);
        return;
      }

      toast.success(result.message || "member updated successfully");
      navigate("/admin/members");
    } catch (error) {
      console.error("Update member error:", error);
      toast.error("An error occurred while updating the member");
    }
  };

  // Upload replacement image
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
      console.error("Upload image error:", error);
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
                    <h4 className="h5">Members / Edit</h4>

                    <Link to="/admin/members" className="btn btn-primary">
                      Back
                    </Link>
                  </div>

                  <hr />

                  {isLoading ? (
                    <p>Loading member...</p>
                  ) : !member ? (
                    <div className="alert alert-danger">
                      member could not be loaded. Check the API response.
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)}>
                      <div className="mb-3">
                        <label className="form-label">Name</label>

                        <input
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
                        <label className="form-label"> Job title</label>

                        <input
                          type="text"
                          className={`form-control ${
                            errors.job_title ? "is-invalid" : ""
                          }`}
                          {...register("job_title", {
                            required: "The job_title field is required",
                          })}
                        />

                        {errors.job_title && (
                          <p className="invalid-feedback">
                            {errors.job_title.message}
                          </p>
                        )}
                      </div>
                      <div className="mb-3">
                        <label className="form-label"> linkedin_url</label>

                        <input
                          type="text"
                          className={`form-control ${
                            errors.linkedin_url ? "is-invalid" : ""
                          }`}
                          {...register("linkedin_url", {
                            required: "The linkedin_url field is required",
                          })}
                        />

                        {errors.linkedin_url && (
                          <p className="invalid-feedback">
                            {errors.linkedin_url.message}
                          </p>
                        )}
                      </div>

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

                      <div className="mb-3">
                        {member.image && (
                          <>
                            <p>Current image:</p>

                            <img
                              src={`${fileUrl}uploads/member/${member.image}`}
                              alt={member.name || "member image"}
                              style={{
                                maxWidth: "200px",
                                height: "auto",
                                objectFit: "cover",
                              }}
                            />
                          </>
                        )}
                      </div>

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

                      <button
                        type="submit"
                        disabled={isDisable || isSubmitting}
                        className="btn btn-primary"
                      >
                        {isDisable
                          ? "Uploading image..."
                          : isSubmitting
                            ? "Updating..."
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
