const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'COLLEGE',
  password: 'arshi@2004',
});
let  getRandomUser=()=> {
  return [
     faker.string.uuid(),
     faker.internet.username(), // before version 9.1.0, use userName()
     faker.internet.email(),
 faker.internet.password(),
  ];
}
//let q="INSERT INTO USER (ID,UNAME,EMAIL,UPASSWORD) VALUES ?";
let data = [];
for(let i=0;i<100;i++)
{
    data.push(getRandomUser());
}
//console.log(data);
let q="INSERT INTO USER (ID,UNAME,EMAIL,UPASSWORD) VALUES ?";
// let user=[
//          ["1","arshi","arshi@gmail.com","123"],
//          ["2","insu","insu@gmail.com","12"]];
try{
    connection.query(q, [data], (err,result)=>{
       if(err) throw err;
        console.log(result);
    });
}
catch{
    console.log(err);
}
connection.end();
//  let  getRandomUser=()=> {
//   return {
//     userId: faker.string.uuid(),
//     username: faker.internet.username(), // before version 9.1.0, use userName()
//     email: faker.internet.email(),
//     password: faker.internet.password(),
//      };
// }
//console.log(getRandomUser());