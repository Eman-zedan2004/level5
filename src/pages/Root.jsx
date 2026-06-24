import { Outlet } from "react-router";
import { Avatar, Link, AppBar, Toolbar, Button } from "@mui/material";

export default function Root() {
  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Link href="/" underline="none" 
          sx={{ flexGrow: 1, color: "inherit", "&:hover": {textDecoration: "underline", fontSize: "18px"} }} 
          >Expenses</Link>
          <Button color="inherit">Login</Button>
          <Avatar alt="sam" src="image/city-sam-mountain.png" />
          {/* <Avatar alt="Cindy Baker" src="https://mui.com/static/images/avatar/3.jpg" /> */}
        </Toolbar>
      </AppBar>

      <Outlet />
    </div>
  );
}
