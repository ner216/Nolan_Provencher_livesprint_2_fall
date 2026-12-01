/**
 * COMPONENT: App.jsx (Main Parent Component)
 * ------------------------------------------
 * This is the main component of the app.
 * It stores the `selectedCourses` state (the courses the user has added).
 * It passes data and functions down to child components.
 */
import { useState } from "react";
import { COURSES } from "./courses";
import CourseList from "./CourseList";
import ScheduleSummary from "./ScheduleSummary";
import OverloadWarning from "./OverloadWarning";

function App() {
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [warning, setWarning] = useState(false)

  // Adds a course to selectedCourses if it is not already in the list
  function handleAddCourse(course) { 
    setSelectedCourses((prev) => {
      // .some() checks if at least one course in selectedCourses already has the same id (returns true or false)
      const alreadyAdded = selectedCourses.some((item) => item.id === course.id);
      if (alreadyAdded) {
        return [...prev]
      } else {
        return [...prev, course]
      }
    });
    handleOverloadWarning();
  }

  function handleRemoveCourse(course) {
    setSelectedCourses(() => {
      return selectedCourses.filter((item) => item.id !== course.id);
    });
    handleOverloadWarning();
  }

  function handleOverloadWarning() {
    setWarning(() => {
      if (selectedCourses.reduce((sum, item) => sum + (item.credits), 0) >= 16) {
        return true;
      } else {
        return false;
      }
    })
    
  }

  return (
    <>
      <main>
        <h1>OU CSE Semester Course Planner</h1>
        <p>Selected Courses: {selectedCourses.length}</p>

        <CourseList courses={COURSES} onAddCourse={handleAddCourse} />

        <hr />
        {/* TICKET 2: Render your ScheduleSummary component below this line */}
        <ScheduleSummary courses={selectedCourses} onRemoveCourse={handleRemoveCourse} />
        <OverloadWarning isOpen={warning} />
      </main>
    </>
  );
}

export default App;
