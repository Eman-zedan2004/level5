import {
  Avatar,
  Link,
  AppBar,
  Toolbar,
  Button,
  IconButton,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

export default function Appbar({ drawerWidth, showDrawer }) {
  return (
    <AppBar
      position="static"
      sx={{
        width: { sm: `calc(100% - ${drawerWidth}px)` },
        ml: { sm: `${drawerWidth}px` },
      }}
    >
      <Toolbar>
        <IconButton
          sx={{ display: { sm: "none" }, color: "inherit", mr: "10px" }}
          onClick={() => {
            showDrawer();
          }}
        >
          <MenuIcon />
        </IconButton>
        <Link
          href="/"
          underline="none"
          sx={{
            flexGrow: 1,
            color: "inherit",
            // "&:hover": { textDecoration: "underline", fontSize: "18px" },
          }}
        >
          Expensses
        </Link>
        <Button color="inherit">Login</Button>
        <Avatar alt="sam" src="image/city-sam-mountain.png" />
        {/* <Avatar alt="Cindy Baker" src="https://mui.com/static/images/avatar/3.jpg" /> */}
      </Toolbar>
    </AppBar>
  );
}
