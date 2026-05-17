import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "./Admin Routes/AdminSidebar";
import "../static/CSS/ViewAdmins.css";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Plus,
  UserRound,
} from "lucide-react";
import { API_BASE } from "../api";
const PAGE_SIZE = 8;

export default function ManageDoctors() {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDoctors();
  }, []);

  async function loadDoctors() {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/api/get-doctors`);
      const contentType = response.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? await response.json()
        : null;

      if (!response.ok) {
        throw new Error(
          data?.message || `Failed to load doctors (${response.status})`,
        );
      }

      // Ensure array
      setDoctors(Array.isArray(data) ? data : []);
    } catch (err) {
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return doctors.filter((d) => {
      if (!q) return true;
      return (
        (d.name || "").toLowerCase().includes(q) ||
        (d.email || "").toLowerCase().includes(q) ||
        (d.specialty || "").toLowerCase().includes(q)
      );
    });
  }, [doctors, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => setPage(1), [query]);

  function toggleSelect(id) {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  }

  function toggleSelectAll() {
    const ids = current.map((d) => d.id);
    const allSelected = ids.length > 0 && ids.every((id) => selected.has(id));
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

        <div style={{ marginTop: "16px" }}>
          <section className="aa-controls">
            <div className="aa-search">
              <Search size={16} className="aa-search-icon" />
              <input
                placeholder="Search doctors by name, email, or specialty..."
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
                    <th className="col-check">
                      <input
                        type="checkbox"
                        checked={
                          current.length > 0 &&
                          current.every((d) => selected.has(d.id))
                        }
                        onChange={toggleSelectAll}
                      />
                    </th>
                    <th>Doctor</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Specialty</th>
                    <th>Registered On</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="aa-empty">
                        Loading doctors...
                      </td>
                    </tr>
                  ) : current.length > 0 ? (
                    current.map((d) => (
                      <tr key={d.id}>
                        <td className="col-check">
                          <input
                            type="checkbox"
                            checked={selected.has(d.id)}
                            onChange={() => toggleSelect(d.id)}
                          />
                        </td>
                        <td>
                          <div>{d.name || "—"}</div>
                        </td>
                        <td className="aa-email">{d.email || "—"}</td>
                        <td className="aa-joined">{d.phone || "—"}</td>
                        <td className="aa-joined">{d.specialty || "—"}</td>
                        <td className="aa-joined">{d.registeredOn || "—"}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6}>
                        <div className="aa-empty-state">
                          <div className="aa-empty-icon">
                            <UserRound size={24} />
                          </div>
                          <h3>No doctors found</h3>
                          <p>There are no doctors to display.</p>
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
                    selected.size > 0 && selected.size === current.length
                  }
                  onChange={toggleSelectAll}
                />
                <span>{selected.size} selected</span>
                <button
                  className="aa-delete"
                  type="button"
                  disabled={selected.size === 0}
                >
                  Delete Selected
                </button>
              </div>

              <div className="aa-footer-center">
                <span>
                  Showing{" "}
                  {filtered.length === 0 ? "0" : (page - 1) * PAGE_SIZE + 1}-
                  {Math.min(page * PAGE_SIZE, filtered.length)} of{" "}
                  {filtered.length} results
                </span>
              </div>

              <div className="aa-pagination">
                <button
                  type="button"
                  onClick={() => setPage((c) => Math.max(1, c - 1))}
                  disabled={page === 1}
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="aa-page-pill">{page}</div>
                <button
                  type="button"
                  onClick={() => setPage((c) => Math.min(totalPages, c + 1))}
                  disabled={page === totalPages}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
