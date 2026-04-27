//Maps

let Student = new Map()

Student.set("name","chandra")
Student.set("age",22)
Student.set("city","Banglore")

console.log(Student)
console.log(Student.get("name"))
console.log(Student.size)

//keys
let data = new Map();

data.set("name","sekhar");
data.set("age",23);

console.log(data.has("name"));
console.log(data.has("age"));

//week map

let week = new WeakMap();
let user = {}

week.set(user,"employee")

console.log(week.get(user));

//By using object

let weak = new  WeakMap();
let obj1={};
let obj2={};

weak.set(obj1,"data1");
weak.set(obj2,"data2");

console.log(weak.get(obj1));
console.log(weak.get(obj2));

//Logical operators

// and ,or , not 

console.log((2<4)&&(2>4));

console.log(10>25);
console.log((2<1) || (2>1))
console.log(!(2<1))

//turnary 
// check adult or minor 

let age = 12;
let res = age>=18 ? " your adult ": "your are minor "
console.log(res);


//even or odd
 let num = 7;
 let check = num%2===0 ? "even num":"odd num";
 console.log(check)

  sallary = 40000;
 (sallary>100000)?console.log("Apply for credit card "):console.log("not eligible for credit card ")

 let first = "chandra"
 let last = "sekhar"

 console.log(first + "" + last);

 //template litralls 

 console.log(`my name is `+ first ,last + " i am a member of nyb")
