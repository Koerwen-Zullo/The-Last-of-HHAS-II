import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { checkAuth } from "../../context/AuthContext";
import "../../static/CSS/ViewAdmins.css";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Plus,
  UserRound,
} from "lucide-react";
import { API_BASE } from "../../api";

const PAGE_SIZE = 8;

export default function ManageAdmins() {
  const navigate = useNavigate();
  const [admins, setAdmins] = useState([]);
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

    loadAdmins();
  }, []);

  async function loadAdmins() {
    try {
      setLoading(true);

      const response = await fetch(
        `${Process.env.REACT_APP_API_URL}/api/load-admins`,
      );

      const contentType = response.headers.get("content-type") || "";

      const data = contentType.includes("application/json")
        ? await response.json()
        : null;

      if (!response.ok) {
        throw new Error(
          data?.message || `Failed to load admins (${response.status})`,
        );
      }

      setAdmins(Array.isArray(data?.admins) ? data.admins : []);
    } catch (err) {
      console.error(err);
      setAdmins([]);
    } finally {
      setLoading(false);
    }
  }

  const filteredAdmins = useMemo(() => {
    const q = query.trim().toLowerCase();

    return admins.filter((admin) => {
      if (!q) return true;

      const fullName =
        `${admin.first_name || ""} ${admin.last_name || ""}`.toLowerCase();

      return fullName.includes(q);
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

  function toggleSelect(id) {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
  }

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

  async function handleDeleteSelected() {
    if (selected.size === 0) return;
    if (!window.confirm(`Delete ${selected.size} admin(s)?`)) return;

    const ids = Array.from(selected);

    const results = await Promise.allSettled(
      ids.map(async (id) => {
        const response = await fetch(
          `${Process.env.REACT_APP_API_URL}api/admin/delete-admin/${id}`,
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

        if (response.status === 400) {
          throw new Error("BAD_REQUEST");
        }

        if (!response.ok) {
          throw new Error(`Failed to delete admin ${id}`);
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
    const selfDeleted = failed.filter(
      (r) => r.reason?.message === "BAD_REQUEST",
    );

    if (failed.length > 0) {
      window.alert(
        `${failed.length} admin account deletion(s) failed. Please try again.`,
      );
    }

    if (selfDeleted.length > 0) {
      window.alert(
        `${selfDeleted.length} admin account deletion(s) failed. You cannot delete yourself.`,
      );
    }

    const succeeded = results.filter((r) => r.status === "fulfilled");

    if (succeeded.length > 0) {
      setSelected(new Set());
      window.alert(`${succeeded.length} admin accounts deletion(s) succeeded.`);
      loadAdmins();
    }
  }

  return (
    <div className="admin-admins-root">
      <main className="admin-admins-content">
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

        <section className="aa-controls">
          <div className="aa-search">
            <Search size={16} className="aa-search-icon" />
            <input
              type="text"
              placeholder="Search admins..."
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
                        currentAdmins.length > 0 &&
                        currentAdmins.every((admin) => selected.has(admin.id))
                      }
                      onChange={toggleSelectAll}
                    />
                  </th>
                  <th>Admin</th>
                  <th>Email</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={3} className="aa-empty">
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
                        {admin.first_name} {admin.last_name}
                      </td>

                      <td className="aa-email">{admin.email}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3}>
                      <div className="aa-empty-state">
                        <UserRound size={24} />
                        <h3>No admins found</h3>
                        <p>There are no administrators to display.</p>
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
                  selected.size > 0 && selected.size === currentAdmins.length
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
                {filteredAdmins.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}-
                {Math.min(page * PAGE_SIZE, filteredAdmins.length)} of{" "}
                {filteredAdmins.length}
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
