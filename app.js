const calcSum = require('./sum.js')

require('./module.js')
console.log("this is nodeJS")
const sum = calcSum(2,3);
console.log(sum);
console.log(calcSum())