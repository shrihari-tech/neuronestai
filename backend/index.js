const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const orderRoutes = require('./Routes/Order');
const userRoutes = require('./Routes/User');
const productRoutes = require('./Routes/Products');
const categoryRoutes = require('./Routes/Category');
const paymentRoutes = require("./Routes/Payment");
const upload = require('./middleware/upload');
dotenv = require('dotenv');
dotenv.config();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.listen(process.env.PORT, () => {
    console.log(`Server is running on http://localhost:${process.env.PORT}`);
})

app.get('/', (req,res)=>{
    res.send('Hello World!');
});

app.use('/orders', orderRoutes);
app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/categories', categoryRoutes);
app.use("/payments", paymentRoutes);
app.use("/uploads", express.static("uploads"));



mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("DB Connected");
})
.catch((err)=>{
    console.log("DB Connecetion eroor: ", err);
})



