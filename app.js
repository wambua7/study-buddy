//query
const studentName = document.getElementById("student-name");
const track = document.getElementById("track");
const hours = document.querySelector("#hours");
const mood = document.querySelectorAll('input[name="mood"]');
const checkInBtn = document.getElementById("check-in-btn");
const clearBtn = document.getElementById("forget-btn");

//loop
function getSelectedMood() {
  let selected = "";
  mood.forEach((radio) => {
    if (radio.checked) {
      selected = radio.value;
    }
  });
  return selected;
}

//functions
function getStudyRating(hours) {
  if (hours === 0) {
    console.log("Rest day");
  } else if (hours <= 2) {
    console.log("Warm-up");
  } else if (hours <= 4) {
    console.log("Good Session");
  } else {
    console.log("Beast Mode");
  }
}

//switch
function getMoodMessage(mood) {
  switch (mood) {
    case "motivated":
      console.log("That's the spirit keep going");
      break;
    case "okay":
      console.log("Push yourself even further");
      break;
    case "tired":
      console.log("Get some rest to feel better and continue studying");
      break;
    case "stuck":
      console.log("Going for a walk clears your mind");
      break;
    default:
      console.log("Rest day");
  }
}

//Build Summary
function buildSummary(student, track, hour, mood) {
  console.log(
    `${student}, studied for ${hour} hours on ${track} and was in a ${mood} mood.`
  );
}

//cookies
function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  let expires = "expires=" + date.toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; ${expires}; path=/`;
}

function deleteCookie(name) {
  setCookie(name, "", -1);
}

function getCookie(name) {
  const cArray = document.cookie.split("; ");
  console.log(cArray);
  for (const item of cArray) {
    const [key, ...rest] = item.split("=");
    if (key === name) {
      return decodeURIComponent(rest.join("="));
    }
  }
  return "";
}

//Event Listeners
checkInBtn.addEventListener("click", () => {
  //conversion
  const student = studentName.value.trim();
  const hour = Number(hours.value);
  const selectedMood = getSelectedMood();

  //validation
  if (student === "") {
    console.log("No name chosen");
    return;
  }

  if (hours.value.trim() === "" || Number.isNaN(hour)) {
    console.log("Hours is not a number");
    return;
  } else if (hour < 0) {
    console.log("Hours chosen is below required ");
    return;
  } else if (hour > 16) {
    console.log("The hours chosen are out of range");
    return;
  }

  console.log("Proceed");

  setCookie("student", student, 7);
  setCookie("track", track.value, 7);
  setCookie("hours", hour, 7);
  setCookie("mood", selectedMood, 7);

  console.log(document.cookie);

  getStudyRating(hour);
  getMoodMessage(selectedMood);
  buildSummary(student, track.value, hour, selectedMood);

  let row = "";
  for (let i = 0; i <= hour; i++) {
    row += "# --";
    console.log(row);
  }
});

//clearItems
clearBtn.addEventListener("click", () => {
  deleteCookie("student");
  deleteCookie("track");
  deleteCookie("mood");
  deleteCookie("hours");
});