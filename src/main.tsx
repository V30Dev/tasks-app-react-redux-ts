import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { store } from "./app/store.ts";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router";
import { router } from "./router/AppRouter.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <main className="bg-zinc-900 h-screen px-6 flex items-center justify-center">
        <RouterProvider router={router} />
      </main>
    </Provider>
  </StrictMode>
);
