import express from "express";

const app = express();

app.use(express.json());


app.post("/api/orderbook/:symbol", (req, res) => {
    
})

app.listen(3000 , () => {
    console.log("server is running")
})