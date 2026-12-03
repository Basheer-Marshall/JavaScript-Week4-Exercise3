// TODO: Create a global variable called globalCount
let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function demonstrateLocalScope() {
  // localCount only exists inside this function
  let localCount = 10;
  localCount += 5;
  console.log("Inside demonstrateLocalScope -> localCount:", localCount);
  console.log("Inside demonstrateLocalScope -> globalCount:", globalCount);
}

demonstrateLocalScope();
// Trying to access localCount outside its function throws a ReferenceError:
// console.log(localCount);

// TODO: Create a function that tries to modify both variables
function modifyBothVariables() {
  // Can directly read and modify globalCount from anywhere
  globalCount += 1;

  // Cannot directly modify a local variable declared inside another function
  // (demonstrateLocalScope's localCount is out of scope here).
  // Creating a variable here creates a separate local variable for this function:
  let localCount = 100;

  console.log("Inside modifyBothVariables -> updated globalCount:", globalCount);
  console.log("Inside modifyBothVariables -> separate localCount:", localCount);
}

modifyBothVariables();
console.log("Outside functions -> final globalCount:", globalCount);

// TODO: Create a Student constructor function
function Student(name, grade, subjects) {
  this.name = name;
  this.grade = grade;
  this.subjects = subjects;

  this.getSummary = function () {
    return `${this.name} (Grade ${this.grade}) - Subjects: ${this.subjects.join(", ")}`;
  };
}

// TODO: Create several student instances
const student1 = new Student("Ashiq", 11, ["JavaScript", "HTML", "CSS"]);
const student2 = new Student("Joshua", 12, ["JavaScript", "TypeScript", "React"]);
const student3 = new Student("Tashreeq", 10, ["HTML", "CSS", "UI Design"]);

console.log(student1.getSummary());
console.log(student2.getSummary());
console.log(student3.getSummary());

// TODO: Create an object literal with nested properties
const academyCourse = {
  title: "Module 1 - Front-End Web Development",
  topic: "JavaScript - Scope and Objects",
  isActive: true,
  instructor: {
    name: "Regan",
    role: "Lead Facilitator",
    contact: {
      email: "regan@example.com",
      room: "Lab 2"
    }
  },
  schedule: {
    days: ["Monday", "Wednesday", "Friday"],
    sessionLengthHours: 3
  },
  describeCourse() {
    return `${this.title}: ${this.topic} (Instructor: ${this.instructor.name} in ${this.instructor.contact.room})`;
  }
};

console.log(academyCourse.describeCourse());
console.log("Nested instructor email:", academyCourse.instructor.contact.email);