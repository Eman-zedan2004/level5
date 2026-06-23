import { Outlet } from "react-router";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
// import ClickIcon from '@mui/icons-material/AdsClick';
import { AdsClick } from "@mui/icons-material";
import { IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

export default function Root() {
  return (
    <div>
      <Typography
        sx={{ border: "2px solid red", color: "error.main", ml: 3, mb: 2 }}
        className="mui"
        variant="h4"
      >
        MUI
      </Typography>
      <Button
        sx={{ display: "flex", mr: "auto", ml: "auto" }}
        endIcon={<AdsClick />}
        variant="contained"
        color="warning"
      >
        click
      </Button>
      <IconButton color="primary" size="large">
        <MenuIcon fontSize="inherit" />
      </IconButton>

      <Outlet />
    </div>
  );
}
