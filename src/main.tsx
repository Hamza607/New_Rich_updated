import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { MantineProvider } from "@mantine/core";
import { AuthProvider } from "./context/AuthContext.tsx";
import { HomeProvider } from "./context/HomeContext.tsx";
import { Notifications } from "@mantine/notifications";
import { DataContextProvider } from "./context/DataContext.tsx";
import { VideoProvider } from "./context/VideoContext.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <>
    <BrowserRouter>
      <MantineProvider>
        <Notifications style={{borderRadius: "40px !important"}} position={"top-center"} />
        <AuthProvider>
          <HomeProvider>
            <DataContextProvider>
              <VideoProvider>

              <App />
              </VideoProvider>
            </DataContextProvider>
          </HomeProvider>
        </AuthProvider>
      </MantineProvider>
    </BrowserRouter>
  </>
);
