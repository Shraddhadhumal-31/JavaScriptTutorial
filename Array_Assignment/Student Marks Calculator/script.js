let marks = [];

const marksForm = document.getElementById("marksForm");
const marksInput = document.getElementById("marksInput");
const message = document.getElementById("message");
const marksList = document.getElementById("marksList");

marksForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const mark = Number(marksInput.value);

    if (marksInput.value.trim() === "" || !Number.isFinite(mark) || mark < 0 || mark > 100) {
        message.textContent = "Please enter a valid mark between 0 and 100.";
        return;
    }
    marks.push(mark);
    marksInput.value = "";
    message.textContent = "";
    displayMarks();
});
function displayMarks() {
    if (marks.length === 0) {
        marksList.textContent = "No marks added yet.";
        return;
    }

    marksList.textContent = "Entered Marks: " + marks.join(", ");
}
document.getElementById("calculateMarks").addEventListener("click", function () {
    if (marks.length === 0) {
        message.textContent = "Please add marks before calculating.";
        return;
    }

    const total = marks.reduce(function (sum, mark) {
        return sum + mark;
    }, 0);

    const average = total / marks.length;
    const highest = Math.max(...marks);
    const lowest = Math.min(...marks);

    document.getElementById("totalMarks").textContent = total;
    document.getElementById("averageMarks").textContent = average.toFixed(2);
    document.getElementById("highestMark").textContent = highest;
    document.getElementById("lowestMark").textContent = lowest;

    message.textContent = "";
});
document.getElementById("resetMarks").addEventListener("click", function () {
    marks = [];
    marksInput.value = "";
    message.textContent = "";
    displayMarks();

    document.getElementById("totalMarks").textContent = "-";
    document.getElementById("averageMarks").textContent = "-";
    document.getElementById("highestMark").textContent = "-";
    document.getElementById("lowestMark").textContent = "-";
});
