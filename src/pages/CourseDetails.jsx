import { Link, useParams } from "react-router-dom";

function CourseDetails() {
  const { id } = useParams();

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

  const course = courses.find(
    (c) => c.id === Number(id)
  );

  return (
    <div className="container">
      <div className="details-card">
        <h1>{course.title}</h1>

        <p>{course.description}</p>

        <p>
          <strong>Instructor:</strong> {course.instructor}
        </p>

        <p>
          <strong>Duration:</strong> {course.duration}
        </p>

        <Link
          to={`/quiz/${course.id}`}
          className="btn"
        >
          Start Quiz
        </Link>
      </div>
    </div>
  );
}

export default CourseDetails;