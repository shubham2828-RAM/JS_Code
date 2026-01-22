const account_id = 283203; // it can't be changed
let accountEmail = "shubham.sharma@rapidshyp.com";
var accountPassword = "shubham@123"; // do not use var in modern JS
accountCity = "Agra"; // global variable we can use without declaring but avoid it
let accountState; // undefined variable

console.log(account_id);
console.table([accountEmail, accountPassword, accountCity, accountState]);
