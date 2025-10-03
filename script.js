// Check if visit count
if (localStorage.getItem("vitShow")) {
  let count = parseInt(localStorage.getItem("vitShow"));
  count++;
  localStorage.setItem("vitShow", count);
} else {
  localStorage.setItem("vitShow", 1);

  // To save my visitor date
  let today = new Date().toLocaleString();
  localStorage.setItem("visitordate: ", today);
}
// To show my visitor when is counting
document.getElementById("visitMsg").innerHTML = `
You have a visitor in this page ${localStorage.getItem("vitShow")} times
`;

// Show for the first time
if (localStorage.getItem("visitordate")) {
  document.getElementById("visitor").innerHTML = `
Your first visit was on this page is ${localStorage.getItem("visitordate")} 
`;
}

// This code is work for reset
function reset() {
  localStorage.removeItem("vitShow");
  localStorage.removeItem("visitordate");
  document.getElementById("visitMsg").innerHTML = "Counter reset!";
  document.getElementById("visitor").innerHTML = "";
}
