let age = 17;
let day = "Sat"; 
let hasMembership = true;

let basePrice;
switch (day) {
case 'mon':
case 'Tue':
case 'Wed':
case 'Thu':
   basePrice = 12;
    break;
case 'Fri':
    basePrice = 15;
break;
case 'sat':
case 'sun':
basePrice = 18;
break;
default:
console.log("Invalid day");
basePrice = 0;
}

let ageDiscount;
if (age < 10) {
ageDiscount = 0.50;
} else if (age <= 17) {
    ageDiscount = 0.25;
} else if (age < 60) {
    ageDiscount = 0.30;
} else {
    ageDiscount = 0.00;
}

let membershipdiscount
if (member = " extra 2$ off");{
    membershipdiscount = 2;
} else {
membershipdiscount = 0;

}

let = finalprice 

let finalPrice = (basePrice * (1 - ageDiscount)) - membershipDiscount;
if (finalPrice < 0);{
    finalPrice = 0;
}


