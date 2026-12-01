import React, { useEffect, useState } from "react";
import { apiUrl, fileUrl } from "../BackendForm/http";
import linkdin from "../../../public/svg/linkedin.svg";
import AboutUs from "../aboutus";
import Hero from "../hero";
import memberImg from "../../../public/img/img8.jpg";

export default function LastestTeam() {
  const [members, setmembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLatestmembers = async () => {
      try {
        const res = await fetch(`${apiUrl}get-members?limit=4`);

        if (!res.ok) {
          throw new Error(`API error: ${res.status}`);
        }

        const result = await res.json();

        setmembers(Array.isArray(result.data) ? result.data : []);
      } catch (err) {
        console.error("Failed to fetch members:", err);
        setError(err.message || "Failed to load members");
      } finally {
        setLoading(false);
      }
    };

    fetchLatestmembers();
  }, []);
  return (
    <>
      <section className="section-8 bg-light py-5">
        <div className="container">
          <div className="section-header text-center">
            <span>Team</span>
            <h2>Our Team</h2>
            <p>
              {" "}
              We excel at transforming visions into reality through outstanding
              craftsmanship and precise. Attention to detail. with years of
              experience and a dedication to quanlity.
            </p>
          </div>
          <div className="row pt-3">
            {loading && <p className="text-center">Loading members...</p>}

            {!loading && error && (
              <p className="text-danger text-center">
                Cannot load members: {error}
              </p>
            )}

            {!loading && !error && members.length === 0 && (
              <p className="text-center">No members available.</p>
            )}
            {members.map((member) => (
              <div className="col-md-6 col-lg-3 mb-3">
                <div className="card shadow border-0">
                  <div className="card-img-top">
                    <img
                      src={
                        member.image
                          ? `${fileUrl}/uploads/member/${member.image}`
                          : memberImg
                      }
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = memberImg;
                      }}
                      alt={member.title || "member"}
                      className="w-100"
                    />
                  </div>
                  <div className="card-body p-4">
                    <div className="card-title pb-0 mb-0">{member.name}</div>
                    <div className="card-sub-title">{member.job_title}</div>
                    {member.linkedin_url && (
                      <a href="#">
                        <img src={linkdin} width={20} height={20}></img>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      ;
    </>
  );
}
