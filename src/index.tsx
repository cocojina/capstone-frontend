import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { Provider } from "react-redux";
import router from "./router/Router";
import GlobalStyles from "./styles/GlobalStyles";
import { theme } from "./styles/theme";
import store from "./store/store";
import App from "./App";
// import Modal from "./components/modal/Modal";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        {/* <Modal /> */}
        <App />
        <RouterProvider router={router} />
      </ThemeProvider>
    </Provider>
  </React.StrictMode>
);
