import { Outlet } from "react-router";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";


export default function Root() {
  return (
    <div>
      <Typography gutterBottom noWrap={false} variant="h5" component="h3" color="secondary">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fuga omnis esse illo reprehenderit quia, aliquid tenetur quos quasi iusto, eius commodi accusamus! Ab, molestiae quis? Ducimus tempora consequatur doloremque pariatur?
      </Typography>
      <h3>html</h3>

      <Outlet />
    </div>
  );
}
