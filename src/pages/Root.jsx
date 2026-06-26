import { Box, createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { deepPurple } from "@mui/material/colors";
import Appbar from "component/Appbar";
import Drawerr from "component/Drawerr";
import { useState } from "react";
import { Outlet } from "react-router";

const drawerWidth = 240;

export default function Root() {
  const [mode, setMode] = useState(
    localStorage.getItem("currentMode") === null ? "light" : 
    localStorage.getItem("currentMode") === "dark" ? "dark" : "light" 
  );
  const darkTheme = createTheme({
    palette: {
      // @ts-ignore
      mode: mode,
      // @ts-ignore
      myColor: {
        main: "#1976d2",
        light: "#2196f3",
        ContrastText: "#fff",
      },
      primary: { main: deepPurple[400], light: deepPurple[300] },
    },
  });
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <div>
        <Appbar drawerWidth={drawerWidth} />
        <Drawerr drawerWidth={drawerWidth} setMode={setMode} />

        <Box
          component="main"
          sx={{
            ml: `${drawerWidth}px`,
            display: "flex",
            justifyContent: "center",
            mt: "50px",
          }}
        >
          <Outlet />
        </Box>
      </div>
    </ThemeProvider>
  );
}
