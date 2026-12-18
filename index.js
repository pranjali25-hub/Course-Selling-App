const express = require("express");
const { userRouter } = require("./Routes/user");
const { coureseRouter } = require("./Routes/coures");
const { adminRouter } = require("./Routes/admin");
const app = express();

app.use("/user", userRouter);
app.use("/course", coureseRouter);
app.use("/admin", adminRouter);



app.listen(3000);