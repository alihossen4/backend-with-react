import e from "express";
import { PORT } from "./src/constants";
const app = express();
const port = 5000;
app.get('/',(req, res)=>{
  res.send("connected")
  res.send("server running");
  
})
app.listen(port,()=>{
  console.log(`Server is running at http://localhot:${PORT}`);
  
})