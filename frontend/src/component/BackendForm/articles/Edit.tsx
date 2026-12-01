import React, { useMemo, useRef, useState } from "react";
import Header from "../../header";
import Footer from "../../footer";
import JoditEditor from "jodit-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import SidebarBackend from "../common/sidebar";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { apiUrl, fileUrl, token } from "../http";

export default function EditArticle({ placeholder }) {
  const editor = useRef(null);
  const [content, setContent] = useState("");
  const [article, setarticle] = useState("");
  const [isDisable, setIsDisable] = useState(false);
  const [imageId, setImageId] = useState(null);
  const params = useParams();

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
  } = useForm({
    defaultValues: async () => {
      const res = await fetch(apiUrl + "articles/" + params.id, {
        method: "GET",
        headers: {
          "Content-type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token()}`,
        },
      });
      const result = await res.json();
      setContent(result.data.content);
      setarticle(result.data);
      return {
        title: result.data.title,
        slug: result.data.slug,
        author: result.data.author,
        status: result.data.status,
      };
    },
  });

  const naviagate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const newData = {
        ...data,
        content: content,
        imageId: imageId,
      };

      const res = await fetch(apiUrl + "articles/" + params.id, {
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
        if (result.errors) {
          Object.values(result.errors)
            .flat()
            .forEach((message) => toast.error(message));
        } else {
          toast.error(result.message || "Failed to update article.");
        }
        return;
      }

      toast.success(result.message || "Article updated successfully.");
      naviagate("/admin/articles");
    } catch (error) {
      console.error("Update article error:", error);
      toast.error("Cannot connect to the server.");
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

      if (!res.ok || result.status !== true) {
        const messages = result.errors
          ? Object.values(result.errors).flat()
          : [result.message || "Image upload failed."];

        messages.forEach((message) => toast.error(message));
        return;
      }

      setImageId(result.data.id);
      toast.success("Image uploaded successfully.");
    } catch (error) {
      console.error("Upload image error:", error);
      toast.error("Cannot upload image.");
    } finally {
      setIsDisable(false);
    }
  };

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
            </div>
            <div className="col-md-9">
              {/* dashboard */}
              <div className="card shadow border-0">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between">
                    <h4 className="h5">Articles/Edit</h4>
                    <Link to="/admin/articles" className="btn btn-primary">
                      Back
                    </Link>
                  </div>
                  <hr />
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Name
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
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Author
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        {...register("author", {
                          required: "The Author field is required",
                        })}
                      />
                      {errors.author && (
                        <p className="invalid-feedback">
                          {errors.author?.message}
                        </p>
                      )}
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
                      <label className="form-label">Image</label>
                      <br />

                      {article?.image && (
                        <div className="pb-3">
                          <img
                            src={`${fileUrl}uploads/articles/small/${article.image}`}
                            alt={article.title || "Article image"}
                            style={{
                              width: "150px",
                              height: "120px",
                              objectFit: "cover",
                              borderRadius: "5px",
                            }}
                            onError={(e) => {
                              console.error("Image URL:", e.currentTarget.src);
                            }}
                          />
                        </div>
                      )}

                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFile}
                      />
                    </div>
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
