import { Link } from "react-router-dom";

function Courses() {
  const courses = [
    {
      id: 1,
      title: "React JS",
      instructor: "John Smith",
      duration: "20 Hours",
      description: "Learn React from basics to advanced."
    },
    {
      id: 2,
      title: "Java Programming",
      instructor: "David Miller",
      duration: "25 Hours",
      description: "Master Java and OOP concepts."
    },
    {
      id: 3,
      title: "Spring Boot",
      instructor: "Robert Johnson",
      duration: "18 Hours",
      description: "Build REST APIs using Spring Boot."
    }
  ];

  return (
    <div className="container">
      <h1>Available Courses</h1>

      <div className="course-grid">
        {courses.map((course) => (
          <div className="course-card" key={course.id}>
            <h3>{course.title}</h3>

            <p>{course.description}</p>

            <p>
              <strong>Instructor:</strong> {course.instructor}
            </p>

            <p>
              <strong>Duration:</strong> {course.duration}
            </p>

            <Link
              className="btn"
              to={`/courses/${course.id}`}
            >
              View Course
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;