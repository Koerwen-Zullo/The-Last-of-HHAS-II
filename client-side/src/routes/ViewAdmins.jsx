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

export default function ManageAdmins() {
  const navigate = useNavigate();
  const [admins, setAdmins] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAdmins();
  }, []);

  // Loads the full admin list from the backend and stores it in local state.
  async function loadAdmins() {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/api/admin/admins`);
      const contentType = response.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? await response.json()
        : null;

      if (!response.ok) {
        throw new Error(
          data?.message || `Failed to load admins (${response.status})`,
        );
      }

      setAdmins(Array.isArray(data) ? data : []);
    } catch (err) {
      // Fallback to sample data if API fails or is unavailable
      // setAdmins(SAMPLE_ADMINS);
      setAdmins([]);
    } finally {
      setLoading(false);
    }
  }

  const filteredAdmins = useMemo(() => {
    const q = query.trim().toLowerCase();
    return admins.filter((admin) => {
      if (!q) return true;
      return (
        (admin.name || "").toLowerCase().includes(q) ||
        (admin.email || "").toLowerCase().includes(q)
      );
    });
  }, [admins, query]);

  const totalPages = Math.max(1, Math.ceil(filteredAdmins.length / PAGE_SIZE));
  const currentAdmins = filteredAdmins.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  useEffect(() => {
    setPage(1);
  }, [query]);

  // Toggles a single admin row in the selection set.
  function toggleSelect(id) {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  }

  // Selects or clears all admins currently visible on the page.
  function toggleSelectAll() {
    const ids = currentAdmins.map((admin) => admin.id);
    const allSelected = ids.length > 0 && ids.every((id) => selected.has(id));
    const next = new Set(selected);
    ids.forEach((id) => {
      if (allSelected) next.delete(id);
      else next.add(id);
    });
    setSelected(next);
  }

  // Deletes the currently selected admins after a confirmation prompt.
  async function handleDeleteSelected() {
    if (selected.size === 0) return;
    if (!window.confirm(`Delete ${selected.size} admin(s)?`)) return;

    try {
      const ids = Array.from(selected);
      await Promise.all(
        ids.map((id) =>
          fetch(`${API_BASE}/api/admin/admins/${id}`, { method: "DELETE" }),
        ),
      );
      setSelected(new Set());
      loadAdmins();
    } catch {}
  }

  return (
    <div className="admin-admins-root">
      <main className="admin-admins-content">
        {/* Page header: title, description, and register button. */}
        <header className="aa-header">
          <div>
            <h1>All Admins</h1>
            <p>Manage and view all system administrators.</p>
          </div>

          <button
            className="aa-register"
            onClick={() => navigate("/admin-dashboard?view=registeradmins")}
          >
            <Plus size={16} />
            Register Admin
          </button>
        </header>

        {/* Search bar and admin table wrapper. */}
        <div style={{ marginTop: "16px" }}>
          <section className="aa-controls">
            <div className="aa-search">
              <Search size={16} className="aa-search-icon" />
              <input
                type="text"
                placeholder="Search admins by name or email..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </section>

          <section className="aa-card">
            <div className="aa-table-wrap">
              {/* Admin table: checkbox column, name, email, and joined date. */}
              <table className="aa-table">
                <thead>
                  <tr>
                    <th className="col-check">
                      <input
                        type="checkbox"
                        checked={
                          currentAdmins.length > 0 &&
                          currentAdmins.every((admin) => selected.has(admin.id))
                        }
                        onChange={toggleSelectAll}
                      />
                    </th>
                    <th>Admin</th>
                    <th>Email</th>
                    <th>Joined On</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={4} className="aa-empty">
                        Loading admins...
                      </td>
                    </tr>
                  ) : currentAdmins.length > 0 ? (
                    currentAdmins.map((admin) => (
                      <tr key={admin.id}>
                        <td className="col-check">
                          <input
                            type="checkbox"
                            checked={selected.has(admin.id)}
                            onChange={() => toggleSelect(admin.id)}
                          />
                        </td>
                        <td>
                          <div>{admin.name || "—"}</div>
                        </td>
                        <td className="aa-email">{admin.email || "—"}</td>
                        <td className="aa-joined">{admin.joinedOn || "—"}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4}>
                        <div className="aa-empty-state">
                          <div className="aa-empty-icon">
                            <UserRound size={24} />
                          </div>
                          <h3>No admins found</h3>
                          <p>There are no administrators to display.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer: selection actions, result count, and pagination controls. */}
            <div className="aa-footer">
              <div className="aa-footer-left">
                <input
                  type="checkbox"
                  checked={
                    selected.size > 0 && selected.size === currentAdmins.length
                  }
                  onChange={toggleSelectAll}
                />
                <span>{selected.size} selected</span>
                <button
                  className="aa-delete"
                  type="button"
                  onClick={handleDeleteSelected}
                  disabled={selected.size === 0}
                >
                  Delete Selected
                </button>
              </div>

              <div className="aa-footer-center">
                <span>
                  Showing{" "}
                  {filteredAdmins.length === 0
                    ? "0"
                    : (page - 1) * PAGE_SIZE + 1}
                  -{Math.min(page * PAGE_SIZE, filteredAdmins.length)} of{" "}
                  {filteredAdmins.length} results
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
