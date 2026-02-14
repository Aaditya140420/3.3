import React, { useState } from "react";
import "./App.css";

/* ===== OOP CLASSES ===== */

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello, my name is ${this.name}.`;
  }

  getRole() {
    return "Person";
  }
}

class Student extends Person {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
  }

  greet() {
    return `Hello, my name is ${this.name} and I'm studying ${this.major}.`;
  }

  getRole() {
    return "Student";
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  greet() {
    return `Hello, my name is ${this.name} and I teach ${this.subject}.`;
  }

  getRole() {
    return "Teacher";
  }
}

/* ===== APP ===== */

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(null);

  const people = [
    new Person("Alex Johnson", 30),
    new Student("Emma Watson", 20, "Computer Science"),
    new Teacher("Dr. James Wilson", 45, "Mathematics"),
  ];

  const filteredPeople =
    filter === "All"
      ? people
      : people.filter((p) => p.getRole() === filter);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <h1>Person Class Hierarchy</h1>

      <div className="controls">
        <select onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Person">Person</option>
          <option value="Student">Student</option>
          <option value="Teacher">Teacher</option>
        </select>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {filteredPeople.map((person, index) => (
        <div className="card" key={index}>
          <div className="header">
            <h2>{person.name}</h2>
            <span className={`badge ${person.getRole().toLowerCase()}`}>
              {person.getRole()}
            </span>
          </div>

          <p className="age">Age: {person.age}</p>

          {expanded === index && (
            <>
              <p className="description">{person.greet()}</p>

              {person.major && (
                <p className="extra">Major: {person.major}</p>
              )}

              {person.subject && (
                <p className="extra">Teaching: {person.subject}</p>
              )}
            </>
          )}

          <button
            className="details-btn"
            onClick={() =>
              setExpanded(expanded === index ? null : index)
            }
          >
            {expanded === index ? "Hide Details" : "View Details"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;