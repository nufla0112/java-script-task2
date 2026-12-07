let age = 15;
let maths = 75;
let science = 35;
let english = 67;

let total = maths + science + english;
let average = total / 3;

console.log(total);
console.log(average);

if (age >= 18 && maths >= 60 && science >= 50 && english >= 50) {
    if (average >= 80) {
        console.log("scholarship eligible");
    }
    else if (average >= 65) {
        console.log("Direct admission")
    }
    else {
        console.log("normal admission");
    }


} else {
    if (age < 18) {
        console.log("not eligible due to age");
    }
    if (maths < 60) {
        console.log("not eligible due to maths score");
    }
    if (science < 50) {
        console.log("not eligible due to science score");
    }
    if (english < 50) {
        console.log("not eligible due to english score");
    }

}