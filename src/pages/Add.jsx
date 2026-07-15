import { Box, Button, InputAdornment, styled, TextField } from "@mui/material";
import { blue } from "@mui/material/colors";
import ArrowIcon from "@mui/icons-material/ArrowCircleRightOutlined";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ColorButton = styled(Button)(({ theme }) => ({
  color: theme.palette.getContrastText(blue[700]),
  // @ts-ignore
  backgroundColor: theme.palette.color.main,
  "&:hover": {
    // @ts-ignore
    backgroundColor: theme.palette.color.main,
    scale: "0.9",
  },
}));

export default function Add() {
  let navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [titleError, setTitleError] = useState(false);
  const [priceError, setPriceError] = useState(false);
  return (
    <Box component="form" sx={{ width: "400px" }} autoComplete="off">
      <TextField
        onChange={(eo) => {
          setTitle(eo.target.value);
        }}
        label="Title"
        fullWidth={true}
        sx={{ m: 1 }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">👉</InputAdornment>
            ),
          },
        }}
        variant="filled"
        error={titleError}
      />
      <br />
      <TextField
        onChange={(eo) => {
          setPrice(Number(eo.target.value));
        }}
        label="Price"
        fullWidth={true}
        sx={{ m: 1 }}
        slotProps={{
          input: {
            startAdornment: <InputAdornment position="start">$</InputAdornment>,
          },
        }}
        variant="filled"
        error={priceError}
        type="number"
      />
      <ColorButton
        variant="contained"
        onClick={() => {
          setTitleError(true);
          setPriceError(true);
          if (title) {
            setTitleError(false);
          }
          if (price) {
            setPriceError(false);
          }
          if (title.trim()) {
            fetch("http://localhost:3000/myData", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({ title, price }),
            }).then(() => {
              navigate("/");
            });
          }
        }}
        sx={{ ml: "300px", mt: "10px" }}
      >
        Submit <ArrowIcon />
      </ColorButton>
    </Box>
  );
}
