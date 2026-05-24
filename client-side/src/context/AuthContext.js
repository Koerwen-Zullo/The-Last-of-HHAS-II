export const checkAuth = async (navigate) => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
    return null;
  }

  const response = await fetch(`${process.env.REACT_APP_API_URL}/api/me`, {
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
