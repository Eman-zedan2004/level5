import {
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useTheme,
} from "@mui/material";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import AddBoxIcon from "@mui/icons-material/AddBox";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import LogoutIcon from "@mui/icons-material/Logout";
import TuneIcon from "@mui/icons-material/Tune";
import { useLocation, useNavigate } from "react-router-dom";
import { Brightness4, Brightness7 } from "@mui/icons-material";

export default function Drawerr({ drawerWidth, setMode }) {
  let naviagte = useNavigate();
  let location = useLocation();
  const theme = useTheme();
  return (
    <Drawer
      sx={{
        display: { xs: "none", sm: "block", md: "none" },
        width: `${drawerWidth}px`,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: `${drawerWidth}px`,
          boxSizing: "border-box",
        },
      }}
      variant="permanent"
      anchor="left"
    >
      <ListItem
        disablePadding
        sx={{ display: "flex", justifyContent: "center", mb: "15px" }}
      >
        <IconButton
          onClick={() => {
            localStorage.setItem(
              "currentMode",
              theme.palette.mode === "dark" ? "light" : "dark",
            );
            setMode(theme.palette.mode === "light" ? "dark" : "light");
          }}
          color="inherit"
        >
          {theme.palette.mode === "dark" ? (
            <Brightness7 sx={{ color: "yellow" }} />
          ) : (
            <Brightness4 />
          )}
        </IconButton>
      </ListItem>

      <Divider />

      <List
        sx={{
          [theme.breakpoints.down("md")]: {
            backgroundColor: theme.palette.secondary.main,
          },
        }}
      >
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <AccountBoxIcon />
            </ListItemIcon>
            <ListItemText primary="Profile" />
          </ListItemButton>
        </ListItem>

        <ListItem
          disablePadding
          sx={{
            bgcolor:
              location.pathname === "/"
                ? // @ts-ignore
                  theme.palette.color.main
                : null,
          }}
        >
          <ListItemButton
            onClick={() => {
              naviagte("/");
            }}
          >
            <ListItemIcon>
              <MonetizationOnIcon />
            </ListItemIcon>
            <ListItemText primary="Expenses" />
          </ListItemButton>
        </ListItem>

        <ListItem
          disablePadding
          sx={{
            bgcolor:
              location.pathname === "/add"
                ? // @ts-ignore
                  theme.palette.color.main
                : null,
          }}
        >
          <ListItemButton
            onClick={() => {
              naviagte("add");
            }}
          >
            <ListItemIcon>
              <AddBoxIcon />
            </ListItemIcon>
            <ListItemText primary="Add" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <TuneIcon />
            </ListItemIcon>
            <ListItemText primary="Settings" />
          </ListItemButton>
        </ListItem>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Log out" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
}
