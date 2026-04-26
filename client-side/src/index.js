import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import Register from "../src/routes/RegisterPage";
import Login from "../src/routes/LoginPage";
import reportWebVitals from "./reportWebVitals";

const root = ReactDOM.createRoot(document.getElementById("root"));
document.getElementById("root").style.height = "100%";
document.getElementById("root").style.minHeight = "100vh";

root.render(
  <React.StrictMode>
    <Login />
  </React.StrictMode>,
);

// If you want to start measuring performance in your app, pass a function
// to  results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
