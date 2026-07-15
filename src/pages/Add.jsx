// @ts-nocheck
import { Box, Button, InputAdornment, styled, TextField } from "@mui/material";
import { blue } from "@mui/material/colors";
import ArrowIcon from "@mui/icons-material/ArrowCircleRightOutlined";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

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
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = ({ title, price }) => {
    price = Number(price);
    fetch("http://localhost:3000/myData", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, price }),
    }).then(() => {
      navigate("/");
    });
  };
  return (
    <Box
      component="form"
      sx={{ width: "400px" }}
      autoComplete="off"
      onSubmit={handleSubmit(onSubmit)}
    >
      <TextField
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
        {...register("title", {
          required: { value: true, message: "Requires Field" },
          minLength: { value: 3, message: "Minmum Length is 3" },
        })}
        error={Boolean(errors.title)}
        helperText={
          Boolean(errors.title) ? errors.title?.message.toString() : null
        }
      />
      <br />
      <TextField
        label="Price"
        fullWidth={true}
        sx={{ m: 1 }}
        slotProps={{
          input: {
            startAdornment: <InputAdornment position="start">$</InputAdornment>,
          },
        }}
        variant="filled"
        {...register("price", {
          required: { value: true, message: "Requires Field" },
        })}
        error={Boolean(errors.price)}
        helperText={
          Boolean(errors.title) ? errors.price?.message.toString() : null
        }
        type="number"
      />
      <ColorButton
        variant="contained"
        onClick={() => {}}
        sx={{ ml: "300px", mt: "10px" }}
        type="submit"
      >
        Submit <ArrowIcon />
      </ColorButton>
    </Box>
  );
}
