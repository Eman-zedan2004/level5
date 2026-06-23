// @ts-nocheck
import { Outlet } from "react-router";
import Typography from "@mui/material/Typography";

export default function Root() {
  return (
    <div>
      <Typography
        sx={{ border: "2px solid red", color: "error.main", ml: 3 }}
        className="mui"
        variant="h4"
      >
        MUI
      </Typography>

      <Outlet />
    </div>
  );
}
