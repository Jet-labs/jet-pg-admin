import { createRoot } from "react-dom/client";
import { ConfigProvider, theme } from "antd";
import App from "./App.jsx";
import "./index.css";
import { ThemeContextProvider, useTheme } from "./logic/contexts/themeContext";
import React from "react";

const ThemeWrapper = ({ children }) => {
  const { isDarkMode } = useTheme();
  return (
    <ConfigProvider
      theme={{
        algorithm: isDarkMode
          ? [theme.darkAlgorithm, theme.compactAlgorithm]
          : [theme.defaultAlgorithm, theme.compactAlgorithm],
        token: {
          colorPrimary: "#545bef", // Matches --primary: 238 87% 67% (Indigo-500)
          borderRadius: 4,
          fontFamily: "'Inter', sans-serif",
        },
      }}
      componentSize="small"
    >
      {children}
    </ConfigProvider>
  );
};

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <ThemeContextProvider>
    <ThemeWrapper>
      <App />
    </ThemeWrapper>
  </ThemeContextProvider>
  // </StrictMode>,
);
