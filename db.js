
const mongoose = require("mongoose");
console.log("connected to mongodb");

mongoose.connect("mongodb+srv://pranjalivyavahare:mongodb%401149@cluster0.9n0sw4k.mongodb.net/course-selling-app");
const { Schema } = mongoose;
const objectId = mongoose.Types.ObjectId;


const userSchema = new Schema({
    email: { type: String, unique: true },
    password: String,
    firstName: String,
    lastName: String    

});

const adminSchema = new Schema({
    email: { type: String, unique: true },
    password: String,
    firstName: String,
    lastName: String 
    
});

const courseSchema = new Schema({
    title: String,
    description: String,
    price: Number,
    imageUrl: String,
    createrId: objectId
    
});

const purchaseSchema = new Schema({
    userId: objectId,
    courseId: objectId
    
});

const userModel = mongoose.model("user", userSchema);
const adminModel = mongoose.model("admin", adminSchema);
const courseModel = mongoose.model("course", courseSchema);
const purchaseModel = mongoose.model("purchase", purchaseSchema);

module.exports = {
    userModel,
    adminModel,
    courseModel,
    purchaseModel
}
