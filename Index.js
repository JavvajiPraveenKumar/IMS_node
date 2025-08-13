const express=require("express")
const dotenv=require("dotenv")
const cors=require('cors')
const authRouter=require("./routes/authRouter")
const productRouter=require("./routes/productRouter")


dotenv.config();
const app=express();
const PORT=process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


app.use("/",authRouter);
app.use("/products",productRouter)
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});