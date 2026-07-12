const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const dotenv = require("dotenv");


dotenv.config();


const app = express();



app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended:true
}));



app.use(express.static("public"));


app.use("/uploads",
express.static("uploads"));





// DATABASE


const db=mysql.createConnection({

host:process.env.DB_HOST,

user:process.env.DB_USER,

password:process.env.DB_PASSWORD,

database:process.env.DB_NAME

});




db.connect((err)=>{


if(err){

console.log("Database error");
console.log(err);

}

else{

console.log("Database connected");

}


});







// CUSTOMER MENU API


app.get("/api/menu",(req,res)=>{


const sql=`

SELECT

menu_items.*,

categories.name AS category


FROM menu_items


JOIN categories


ON menu_items.category_id=categories.id


WHERE available=true


`;



db.query(sql,(err,result)=>{


if(err)

return res.status(500).json(err);



res.json(result);


});


});







// ADMIN ROUTES


const adminRoutes=require("./routes/admin");


app.use(
"/api/admin",
adminRoutes
);







app.get("/",(req,res)=>{


res.send("Cafe Menu System Running");


});






const PORT=process.env.PORT || 3000;



app.listen(PORT,()=>{


console.log(
`Server running on port ${PORT}`
);


});