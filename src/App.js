import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { deepPurple } from "@mui/material/colors";
import Add from "pages/Add";
import Expenses from "pages/Expenses";
import Root from "pages/Root";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {main: deepPurple[400], light: deepPurple[300]},
  },
});

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Root />}>
      <Route index element={<Expenses />} />
      <Route path="add" element={<Add />} />
    </Route>,
  ),
);

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
