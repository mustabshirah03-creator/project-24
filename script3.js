function displayData() {
  const student = {
    name: "Ayesha",
    age: 18,
    city: "Karachi"
  };

  const subjects = ["Math", "Physics", "Computer"];

  document.getElementById("objectNode").innerText =
    "Student Name: " + student.name;

  document.getElementById("arrayNode").innerText =
    "Subjects: " + subjects.join("*");

  const fromNode = document.getElementById("objectNode").innerText;
  document.getElementById("copiedNode").innerText =
    "Copied Value: " + fromNode;
}