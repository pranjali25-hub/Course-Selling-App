const express = require("express");
const { userRouter } = require("./Routes/user");
const { coureseRouter } = require("./Routes/coures");
const app = express();

app.use("/user", userRouter);
app.use("/course", coureseRouter);



app.listen(3000);