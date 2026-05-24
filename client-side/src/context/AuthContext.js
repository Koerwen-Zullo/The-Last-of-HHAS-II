export const checkAuth = async (navigate) => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
    return null;
  }

  const response = await fetch("http://127.0.0.1:5000/api/me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    localStorage.removeItem("user_id");
    localStorage.removeItem("token");

    navigate("/login");
    return null;
  }

  const data = await response.json();
  return data;
};
