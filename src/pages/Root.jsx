import { Outlet } from "react-router";
import Button from "@mui/material/Button";
import { Link } from "@mui/material";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";

export default function Root() {
  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Link href="/" underline="none" sx={{ flexGrow: 1, color: "inherit" }} >Expenses</Link>
          <Button color="inherit">Login</Button>
        </Toolbar>
      </AppBar>

      <Outlet />
    </div>
  );
}
