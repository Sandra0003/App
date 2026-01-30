// var http = require("http");
// http
//   .createServer(function (req, res) {
//     res.write("hello jhjh");
//     res.end();
//   })
//   .listen("8080");

console.log("opo")

let ex= 90

let sum = (num1,num2) => num1+num2
// module.exports.sum = sum;
// module.exports.ex = ex;
module.exports = {sum:sum, ex:ex}
