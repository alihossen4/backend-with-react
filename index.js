import express from "express";
import { PORT } from "./src/constants.js";
const app = express();

app.get('/',(req, res)=>{
  res.send("connected")
// ("server running");
  
})
app.listen(PORT,()=>{
  console.log(`Server is running at http://localhost:${PORT}`);
  
})