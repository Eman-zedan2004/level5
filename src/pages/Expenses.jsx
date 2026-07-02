// @ts-nocheck
import { Paper, Typography, IconButton, Box } from "@mui/material";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { useEffect, useState } from "react";

export default function Expenses() {
  let amount = 0;
  const [myData, setMyData] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3000/myData")
      .then((response) => response.json())
      .then((data) => console.log(setMyData(data)));
  }, []);
  const deleteFunction = (item) => {
    fetch(`http://localhost:3000/myData/${item.id}`, {
      method: "DELETE",
    });
    const newArray = myData.filter((myObject) => {
      return myObject.id !== item.id;
    });
    setMyData(newArray);
  };
  return (
    <Box>
      {myData.map((item) => {
        amount += item.price;
        return (
          <Paper
            sx={{
              display: "flex",
              width: "400px",
              justifyContent: "space-between",
              mt: "20px",
              mb: "20px",
              pt: "35px",
              pb: "8px",
              pl: "15px",
              pr: "15px",
              position: "relative",
              // backgroundColor: "#eef2f7",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.2)",
            }}
          >
            <Typography variant="h6">{item.title}</Typography>
            <Typography
              variant="h6"
              sx={{ opacity: "0.7", fontWeight: "600px" }}
            >
              {item.price}$
            </Typography>
            <IconButton
              sx={{ position: "absolute", top: "0", right: "0" }}
              onClick={() => deleteFunction(item)}
            >
              <HighlightOffIcon />
            </IconButton>
          </Paper>
        );
      })}
      <Typography
        variant="h6"
        sx={{ mt: "50px", width: "100%", textAlign: "center" }}
      >
        You spend ${amount}
      </Typography>
    </Box>
  );
}
