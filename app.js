//query
const studentName = document.getElementById("student-name");
const track = document.getElementById("track");
const hours = document.querySelector("hours");
const mood = document.querySelectorAll('radio');

//loop



//conversion
const hour = Number(hours);
console.log(typeof hours);
console.log(typeof hour);

//validation
student = studentName.trim();
if (student === ""){
    alert("No name chosen");
}
else {
    console.log("Proceed");
}

if (hour === NaN || hour === ""){
    alert("Hours is not a number");
}
else if (hour < 0){
    alert("Hours chose is below required ");
}
else if ( hour > 16){
    alert("The hours chosen are out of range");
}






