import AdminSidebar from "../routes/AdminSidebar";
import AdminPage from "../routes/AdminPage";

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <AdminSidebar />

      {/* MAIN CONTENT */}
      <main className="admin-main">
        <AdminPage />
      </main>
    </div>
  );
}
