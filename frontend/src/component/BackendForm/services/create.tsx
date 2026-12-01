import React, { useState, useRef, useMemo } from "react";
import Header from "../../header";
import Footer from "../../footer";
import SidebarBackend from "../common/sidebar";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { apiUrl, token } from "../http";
import { toast } from "react-toastify";
import JoditEditor from "jodit-react";

export default function CreateService({ placeholder }) {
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
      title: "",
      slug: "",
      short_desc: "",
      status: "1",
    },
  });

  const onSubmit = async (data) => {
    try {
      const res = await fetch(`${apiUrl}services`, {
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
          : result.message || "Failed to create service";

        toast.error(message);
        return;
      }

      toast.success(result.message || "Service added successfully");
      navigate("/admin/services");
    } catch (error) {
      console.error("Create service error:", error);
      toast.error("An error occurred while creating the service");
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
                    <h4 className="h5">Services / Create</h4>

                    <Link to="/admin/services" className="btn btn-primary">
                      Back
                    </Link>
                  </div>

                  <hr />

                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-3">
                      <label className="form-label">Name</label>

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

                    <div className="mb-3">
                      <label className="form-label">Short Description</label>

                      <textarea
                        className="form-control"
                        rows={4}
                        {...register("short_desc")}
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Content</label>

                      <JoditEditor
                        ref={editor}
                        value={content}
                        config={config}
                        tabIndex={1}
                        onBlur={(value) => setContent(value)}
                      />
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
