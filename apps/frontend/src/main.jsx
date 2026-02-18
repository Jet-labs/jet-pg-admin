import { createRoot } from "react-dom/client";
import { ConfigProvider, theme } from "antd";
import App from "./App.jsx";
import "./index.css";
import React from "react";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <ConfigProvider
    theme={{
      algorithm: theme.compactAlgorithm,
      token: {
        colorPrimary: "#545bef", // Matches --primary: 238 87% 67% (Indigo-500)
        borderRadius: 6,
        fontFamily: "'Inter', sans-serif",
      },
    }}
    componentSize="small"
  >
    <App />
  </ConfigProvider>
  // </StrictMode>,
);
