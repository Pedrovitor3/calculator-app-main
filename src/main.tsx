import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./assets/styles/styles.index.css";
import App from "./App.tsx";
import { MantineProvider } from "@mantine/core";
import { ConfigProvider } from "antd";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MantineProvider>
      <ConfigProvider>
        <App />
      </ConfigProvider>
    </MantineProvider>
  </StrictMode>
);
