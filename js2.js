// Define an array of student grades
let grades = [45, 72, 88, 29, 53, 100, 67];

// Function to calculate average and check pass/fail
function getAverage(grades) {
  let sum = 0;

  // Loop to calculate the sum
  for (let i = 0; i < grades.length; i++) {
    sum += grades[i];
  }

  let average = sum / grades.length;

  // Check if average is passing or failing
  if (average >= 50) {
    console.log("Average:", average.toFixed(2), "→ Passing");
  } else {
    console.log("Average:", average.toFixed(2), "→ Failing");
  }

  return average;
}

// Function to filter passing grades (≥ 50)
function filterPassed(grades) {
  return grades.filter(grade => grade >= 50);
}

// Function to increase each grade by 10 (max 100)
function doubleGrades(grades) {
  return grades.map(grade => Math.min(grade + 10, 100));
}

// Call the functions
console.log("Original Grades:", grades);

let avg = getAverage(grades);

let passed = filterPassed(grades);
console.log("Passing Grades:", passed);

let boosted = doubleGrades(grades);
console.log("Grades after +10 boost:", boosted);
