import { Box, Button, InputAdornment, styled, TextField } from "@mui/material";
import { blue } from "@mui/material/colors";
import ArrowIcon from '@mui/icons-material/ArrowCircleRightOutlined';

const ColorButton = styled(Button)(({ theme }) => ({
  color: theme.palette.getContrastText(blue[700]),
  // @ts-ignore
  backgroundColor: theme.palette.myColor.main,
  "&:hover": {
    // @ts-ignore
    backgroundColor: theme.palette.myColor.light,
    scale: "0.9"
  },
}));

export default function Add() {
  return (
    <Box component="form" sx={{ width: "400px" }}>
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
      />
      <br />
      <TextField
        label="Price"
        fullWidth={true}
        sx={{ m: 1 }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">kg</InputAdornment>
            ),
          },
        }}
        variant="filled"
      />
      <ColorButton variant="contained" sx={{ml: "300px", mt: "10px"}}>Submit <ArrowIcon /></ColorButton>
    </Box>
  );
}
