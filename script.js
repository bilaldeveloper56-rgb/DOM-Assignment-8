const nameInput = document.getElementById("nameInput");
const saveBtn = document.getElementById("saveName");
const removeBtn = document.getElementById("removeName");
const displayPara = document.getElementById("displayName");
const toggleDarkBtn = document.getElementById("toggleDark");
const clearAllBtn = document.getElementById("clearAll");
const body = document.body;
// Task_1 and Task_3
saveBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (name === "") return;

  localStorage.setItem("userName", name);
  displayPara.textContent = name;
  alert("Name saved successfully!");
});
// Task_2
const savedName = localStorage.getItem("userName");
if (savedName) {
  displayPara.textContent = savedName;
  nameInput.value = savedName;
}

// Task_4
removeBtn.addEventListener("click", () => {
  localStorage.removeItem("userName");
  displayPara.textContent = "";
  nameInput.value = "";
});
// Task_5
const darkModeState = JSON.parse(localStorage.getItem("darkMode"));
if (darkModeState) {
  body.classList.add("dark-mode");
}
toggleDarkBtn.addEventListener("click", () => {
  const isDark = body.classList.toggle("dark-mode");
  localStorage.setItem("darkMode", JSON.stringify(isDark));
});

// Task_6
clearAllBtn.addEventListener("click", () => {
  localStorage.clear();
  displayPara.textContent = "";
  nameInput.value = "";
  body.classList.remove("dark-mode");
});
