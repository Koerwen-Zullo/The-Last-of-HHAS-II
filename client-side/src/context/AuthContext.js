export const checkAuth = async (navigate) => {
  const token = localStorage.getItem("token");
  if (!token) {
    navigate("/login");
    return null;
  }
  try {
    const response = await fetch("http://127.0.0.1:5000/api/me", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      localStorage.removeItem("user_id");
      localStorage.removeITem("token");
      navigate("/login");
      return null;
    }
    return data;
  } catch (err) {
    window.alert("Expired Login Credentials! Please Login Again.", err);
    navigate("/login");
    return null;
  }
};
