const express=require("express");
const cors=require("cors");
const dotenv=require("dotenv");

dotenv.config();

const app=express();

app.use(cors());
app.use(express.json());

const inventoryRoutes=require("./routes/inventoryRoutes");

app.use("/api/items",inventoryRoutes);

app.get("/",(req,res)=>{
    res.json({
        success:true,
        message:"Inventory Management API is Running..."
    });
});

const errorHandler = require("./middleware/errorHandler");
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});