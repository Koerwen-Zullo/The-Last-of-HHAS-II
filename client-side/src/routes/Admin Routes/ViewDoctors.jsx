import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../static/CSS/ViewDoctors.css";
import { checkAuth } from "../../context/AuthContext";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Plus,
  UserRound,
} from "lucide-react";
import { API_BASE } from "../../api";

const PAGE_SIZE = 8;

export default function ManageDoctors() {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verify = async () => {
      const user = await checkAuth(navigate);

      if (user) {
        console.log("Authenticated:", user);
      }
    };

    verify();
    loadDoctors();
  }, []);

  async function loadDoctors() {
    try {
      setLoading(true);

      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/get-doctors`,
        {
          method: "GET",
          headers: {
            authorization: `Bearer ${localStorage.getItem("token")}`,
            "content-type": "application/json",
          },
        },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "Failed to load doctors");
      }

      setDoctors(Array.isArray(data?.doctors) ? data.doctors : []);
    } catch (err) {
      console.error(err);
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  }

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();

    return doctors.filter((doctor) => {
      if (!q) return true;

      return doctor.name.toLowerCase().includes(q);
    });
  }, [doctors, query]);

  const totalPages = Math.max(1, Math.ceil(filteredDoctors.length / PAGE_SIZE));

  const currentDoctors = filteredDoctors.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  useEffect(() => {
    setPage(1);
  }, [query]);

  function toggleSelect(id) {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  }

  async function handleDeleteSelected() {
    if (selected.size === 0) return;
    if (!window.confirm(`Delete ${selected.size} doctor(s)?`)) return;

    const ids = Array.from(selected);

    const results = await Promise.allSettled(
      ids.map(async (id) => {
        const response = await fetch(
          `${process.env.REACT_APP_API_URL}api/admin/delete-doctor/${id}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
          },
        );

        if (response.status === 401 || response.status === 403) {
          throw new Error("UNAUTHORIZED");
        }

        if (!response.ok) {
          throw new Error(`Failed to delete doctor ${id}`);
        }

        return response.json();
      }),
    );

    const hasAuthError = results.some(
      (result) =>
        result.status === "rejected" &&
        result.reason?.message === "UNAUTHORIZED",
    );

    if (hasAuthError) {
      window.alert("Expired token, please log in again");
      localStorage.removeItem("token");
      navigate("/login");
      return;
    }

    const failed = results.filter((r) => r.status === "rejected");
    if (failed.length > 0) {
      window.alert(
        `${failed.length} doctor account deletion(s) failed. Please try again.`,
      );
    }

    const succeeded = results.filter((r) => r.status === "fulfilled");
    if (succeeded.length > 0) {
      setSelected(new Set());
      window.alert(`${succeeded.length} doctor account deletion(s) succeeded.`);
      loadDoctors();
    }
  }
  function toggleSelectAll() {
    const ids = currentDoctors.map((doctor) => doctor.id);
    const allSelected = ids.every((id) => selected.has(id));

    const next = new Set(selected);

    ids.forEach((id) => {
      if (allSelected) next.delete(id);
      else next.add(id);
    });

    setSelected(next);
  }

  return (
    <div className="admin-admins-root">
      <main className="admin-admins-content">
        <header className="aa-header">
          <div>
            <h1>All Doctors</h1>
            <p>Manage and view all registered doctors in the system.</p>
          </div>

          <button
            className="aa-register"
            onClick={() => navigate("/admin-dashboard?view=registerdoctors")}
          >
            <Plus size={16} />
            Register Doctor
          </button>
        </header>

        <section className="aa-controls">
          <div className="aa-search">
            <Search size={16} />
            <input
              placeholder="Search doctors..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </section>

        <section className="aa-card">
          <div className="aa-table-wrap">
            <table className="aa-table">
              <thead>
                <tr>
                  <th></th>
                  <th>Doctor</th>
                  <th>Email</th>
                  <th>Specialization</th>
                  <th>Contact</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={4}>Loading doctors...</td>
                  </tr>
                ) : currentDoctors.length > 0 ? (
                  currentDoctors.map((doctor) => (
                    <tr key={doctor.id}>
                      <td className="col-check">
                        <input
                          type="checkbox"
                          checked={selected.has(doctor.id)}
                          onChange={() => toggleSelect(doctor.id)}
                        />
                      </td>
                      <td>{doctor.name || "—"}</td>
                      <td>{doctor.email || "—"}</td>
                      <td>{doctor.specialization || "—"}</td>
                      <td>{doctor.contact_number || "—"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4}>
                      <div className="aa-empty-state">
                        <UserRound size={24} />
                        <h3>No doctors found</h3>
                        <p>No doctors available in system.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="aa-footer">
            <div className="aa-footer-left">
              <input
                type="checkbox"
                checked={
                  selected.size > 0 && selected.size === currentDoctors.length
                }
                onChange={toggleSelectAll}
              />

              <span>{selected.size} selected</span>

              <button
                className="aa-delete"
                onClick={handleDeleteSelected}
                disabled={selected.size === 0}
              >
                Delete Selected
              </button>
            </div>

            <div className="aa-footer-center">
              <span>
                Showing{" "}
                {filteredDoctors.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}-
                {Math.min(page * PAGE_SIZE, filteredDoctors.length)} of{" "}
                {filteredDoctors.length}
              </span>
            </div>

            <div className="aa-pagination">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                <ChevronLeft size={16} />
              </button>

              <div className="aa-page-pill">{page}</div>

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
