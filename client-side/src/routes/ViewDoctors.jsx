import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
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
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "Failed to load doctors");
      }

      // ✅ FIX: backend sends `doctors`
      setDoctors(Array.isArray(data?.doctors) ? data.doctors : []);
    } catch (err) {
      console.error(err);
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return doctors.filter((d) => {
      if (!q) return true;

      const fullName = (d.name || "").toLowerCase();

      return (
        fullName.includes(q) ||
        (d.email || "").toLowerCase().includes(q) ||
        (d.specialization || "").toLowerCase().includes(q)
      );
    });
  }, [doctors, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const current = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [query]);

  function toggleSelect(id) {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  }

  function toggleSelectAll() {
    const ids = current.map((d) => d.id);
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
                ) : current.length > 0 ? (
                  current.map((d) => (
                    <tr key={d.id}>
                      <td>{d.name || "—"}</td>
                      <td>{d.email || "—"}</td>
                      <td>{d.specialization || "—"}</td>
                      <td>{d.contact_number || "—"}</td>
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

          <div className="aa-pagination">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              <ChevronLeft size={16} />
            </button>

            <div>{page}</div>

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
