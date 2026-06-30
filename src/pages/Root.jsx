import { Box, createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { teal } from "@mui/material/colors";
import Appbar from "component/Appbar";
import Drawerr from "component/Drawerr";
import { useState } from "react";
import { Outlet } from "react-router";

const drawerWidth = 240;

export default function Root() {
  const [mode, setMode] = useState(
    localStorage.getItem("currentMode") === null
      ? "light"
      : localStorage.getItem("currentMode") === "dark"
        ? "dark"
        : "light",
  );
  const darkTheme = createTheme({
    palette: {
      // @ts-ignore
      mode,
      ...(mode === "light"
        ? {
            // palette values for Light mode
            color: {
              main: "#647488",
            },
          }
        : {
            // palette values for dark mode
            color: {
              main: teal[500],
            },
          }),
    },
  });
  const [display, setDisplay] = useState("none");
  const [typeDrawer, setTypeDrawer] = useState("permanent");

  const showDrawer = () => {
    setTypeDrawer("temporary");
    setDisplay("block");
  };

  const hideDrawer = () => {
    setTypeDrawer("permanent");
    setDisplay("none");
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <div>
        <Appbar drawerWidth={drawerWidth} showDrawer={showDrawer} />
        <Drawerr
          drawerWidth={drawerWidth}
          setMode={setMode}
          display={display}
          typeDrawer={typeDrawer}
          hideDrawer={hideDrawer}
        />

        <Box
          component="main"
          sx={{
            ml: { sm: `${drawerWidth}px` },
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
