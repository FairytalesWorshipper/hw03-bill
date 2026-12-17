// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;

//work out each share here
const eachShare = (bill - leftover) / friends;
const isFriendsEven = friends % 2 === 0;
const canPay = wallet >= eachShare && bill > 0;

console.log(`Bill: ${bill} GEL`);
console.log(`Each friend pays: ${eachShare} GEL`);
console.log(`Leftover: ${leftover} GEL`);
console.log(`Friends count is even: ${isFriendsEven}`);
console.log(`Enough money in wallet and bill > 0: ${canPay}`);

// Number("ten") prints NaN (Not a Number) because "ten" contains letters, not numeric digits, so it cannot be converted into a valid number.
console.log(Number("ten"));
