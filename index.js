const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require("express");
const app = express();
const path = require("path");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'COLLEGE',
  password: 'arshi@2004',
});

let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(), // Corrected here
    faker.internet.email(),
    faker.internet.password(),
  ];
};

// let data = [];
// for (let i = 0; i < 100; i++) {
//   data.push(getRandomUser());
// }

// let q = "INSERT INTO USER (ID, UNAME, EMAIL, UPASSWORD) VALUES ?";

// connection.query(q, [data], (err, result) => {
//   if (err) throw err;
//   console.log("Data inserted:", result.affectedRows, "rows.");
//   connection.end();
// });
app.get("/",(req,res)=>
{
  let q=`select count(*) from user`;
  try{
    connection.query(q, (err,result)=>{
       if(err) throw err;
        console.log(result);
        let count=result[0]["count(*)"];
        res.render("home.ejs",{ count});
    });
}
catch{
    console.log(err);
    res.send("some error");
}
})
app.get("/users",(req,res)=>
{
  let q=`select * from user`;
  try{
    connection.query(q,  (err,result)=>{
       if(err) throw err;
     // res.send(result);
       //let data=result;
      //console.log(result);
        res.render("users.ejs",{ result});
    });
}
catch{
    console.log(err);
}
})
app.listen("8080",()=>
{
  console.log("the node is listening at ");
})
