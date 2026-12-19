const express = require("express");
const mongoose = require("mongoose");

const { userRouter } = require("./Routes/user");
const { coureseRouter } = require("./Routes/coures");
const { adminRouter } = require("./Routes/admin");
const app = express();
app.use(express.json());

app.use("/user", userRouter);
app.use("/course", coureseRouter);
app.use("/admin", adminRouter);

async function main() {
    await mongoose.connect("mongodb+srv://pranjalivyavahare:mongodb%401149@cluster0.9n0sw4k.mongodb.net/course-selling-app");
    console.log("live on port 3000");
    app.listen(3000);
}

main();
