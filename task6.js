let student1 = 35;
let student2 = 20;
let student3 = 20;


let classAverage = (student1 + student2 + student3) / 3;



// Check for a highest mark
if (student1 >= student2 && student1 >= student3) {
    console.log(student1);
}
else if (student2 >= student1 && student2 >= student3) {
    console.log(student2);
}
else {
    console.log(student3);
}
// Check for a lowest mark
if (student1 <= student2 && student1 <= student3) {
    console.log(student1);
}
else if (student2 <= student1 && student2 <= student3) {
    console.log(student2);
}
else {
    console.log(student3);
}

// Check for a tie
if (student1 === student2 || student1 === student3 || student2 === student3) {
    console.log("Tie");
}

// Check class performance
if (student1 > 90 || student2 > 90 || student3 > 90) {
    console.log("Outstanding Class Performance");
}
 if (classAverage < 40) {
    console.log("Class Needs Improvement");
}