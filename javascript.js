//                                                                 // Array  ///

// // Question no: 1

// // empty array //

// // var students =[];

// // Question no: 2

// // var students = new Array();


// // Question no: 3

// // var students = ["Apple","Cat","Cycle"];

// // Question no: 3

// //  var students = [0,1,2,3,4,5,6,7,8,9,10]; 

// // Question no: 4

// // var students = [true , false , true , false];

// // Question no: 6

// // var mixed =["Umar",92,true,false];

// // Question no: 7
// //  Qualification //

// // var edu = ["matric" , "Intermediate" , "Graduation" , "PHD"];



// // Question no: 8

// // var names = ["Ali", "Sara", "Hamza"];
// // var marks = [400, 350, 480]; 

// // document.write(names[0] + " got " + marks[0] + "<br>");
// // document.write(names[1] + " got " + marks[1] + "<br>");
// // document.write(names[2] + " got " + marks[2] + "<br>");



// // Question no: 9

// var colors = ["Red", "Yellow", "Pink"];
// document.write(colors + "<br>");  
// // Output: Red,Yellow,Pink   → initial array

// colors.unshift("Yellow");
// document.write(colors + "<br>");  
// // Adds "Yellow" at start  
// // Array: Yellow,Red,Yellow,Pink

// colors.push("Black");
// document.write(colors + "<br>");  
// // Adds "Black" at end  
// // Array: Yellow,Red,Yellow,Pink,Black

// colors.unshift("Pink", "Orange");
// document.write(colors + "<br>");  
// // Adds "Pink" and "Orange" at start  
// // Array: Pink,Orange,Yellow,Red,Yellow,Pink,Black

// colors.shift();
// document.write(colors + "<br>");  
// // Removes first item ("Pink")  
// // Array: Orange,Yellow,Red,Yellow,Pink,Black

// colors.pop();
// document.write(colors + "<br>");  
// // Removes last item ("Black")  
// // Array: Orange,Yellow,Red,Yellow,Pink

// colors.splice(2, 0, "White");  
// document.write(colors + "<br>");  
// // Adds "White" at index 2, remove 0 items  
// // Array: Orange,Yellow,White,Red,Yellow,Pink

// colors.splice(1, 2);  
// document.write(colors + "<br>");  
// // Remove 2 items starting from index 1 ("Yellow" and "White")  
// // Array: Orange,Red,Yellow,Pink


// // Question no: 10

// // var scores =[320,120,480,230];
// // scores.sort();
// // document.write(scores);



// // Question no: 11

// // var cities =["karachi","Lahore","Islamabad","Quetta"];
// // var selected=cities.slice(0,4);

// // document.write(selected);




// // Question no: 12

// // var array=["this","is","my","Lion"];
// // var result=array.join("");

// // document.write(result);



// // Question no: 13

// // var queue =[];

// // queue.push("A");
// // queue.push("B");
// // queue.push("C");

// // document.write(queue.shift());

// // Question no: 14

// // var stack = [];

// // stack.push("A");
// // stack.push("B");
// // stack.push("C");

// // document.write(stack.pop());  // C comes out first


// // Question no: 15

// //  Dropdown of phone companies

// // var mobile = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

// // document.write("<select>");
// // for (var i = 0; i < mobile.length; i++) {
// //     document.write("<option>" + mobile[i] + "</option>");
// // }
// // document.write("</select>");




