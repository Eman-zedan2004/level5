import { Avatar, Link, AppBar, Toolbar, Button } from "@mui/material";

export default function Appbar({drawerWidth}) {
  return (
    <AppBar position="static" sx={{ width: `calc(100% - ${drawerWidth}px)`, ml: `${drawerWidth}px` }}>
      <Toolbar>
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
