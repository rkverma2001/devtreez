import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../App";

/** Render the whole app at a URL. */
export function renderApp(path = "/") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}
