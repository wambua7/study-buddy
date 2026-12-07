//query
const studentName = document.getElementById("student-name");
const track = document.getElementById("track");
const hours = document.querySelector("hours");
const mood = document.querySelectorAll("input[name:radio]");


//loop

let isChecked = mood.forEach(radio => {
        if (isChecked.checked){
            console.log(`${radio.value}`)
        } 
});

//conversion
console.log(typeof hours);
const hour = Number(hours);
console.log(typeof hour);

//validation
student = studentName.trim();
if (student === "" || student === null){
    alert("No name chosen");
}
else {
    console.log("Proceed");
}

if (hour === NaN || hour === ""){
    alert("Hours is not a number");
}
else if (hour < 0){
    alert("Hours chosen is below required ");
}
else if ( hour > 16){
    alert("The hours chosen are out of range");
}


//functions

function getStudyRating(hours){
    if (hours === 0){
        alert("Rest day");
    }
    else if (hours <= 2) {
        alert("Warm-up");
    }
    else if (hours <= 4){
        alert("Good Session");
    }
    else if (hours >= 5){
        alert("Beast Mode");
    }
}


//switch
function getMoodMessage (mood){
    switch (mood){
        case 'motivated':
            console.log("That's the spirit keep going");
            break;
        case 'okay':
            console.log("Push yourself even further");
            break;
        case 'tired':
            console.log("Get some rest to feel better and continue studying");
            break;
        case 'stuck':
            console.log("Going for a walk clears your mind");
            break;
        default  :
            console.log("Rest day");
    }
}







