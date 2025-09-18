import "./App.css";
import "@mantine/core/styles.css";
import "@mantine/core/styles/global.css";
import Router from "./core/Routes/Router";
import * as amplitude from '@amplitude/analytics-browser';
import { useEffect } from "react";

function App() {

  useEffect(() => {
    const amplitudeApiKey = import.meta.env.VITE_AMPLITUDE_API_KEY;
    if (amplitudeApiKey) {
      amplitude.init(amplitudeApiKey, { autocapture: true });
    } else {
      console.error("Amplitude API key is missing!");
    }
  }, []);

  return (
    <>
      <Router />
    </>
  );
}

export default App;
