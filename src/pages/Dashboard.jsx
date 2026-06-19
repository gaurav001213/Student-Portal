import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


function Dashboard() {

  const navigate = useNavigate();
  const user = JSON.parse(
  localStorage.getItem("currentUser")
);

  const [courses, setCourses] = useState([]);

  useEffect(() => {

    const courseData = [
      {
        id: 1,
        title: "React JS",
        progress: 85,
        completed: false
      },
      {
        id: 2,
        title: "Java Programming",
        progress: 100,
        completed: true
      },
      {
        id: 3,
        title: "Spring Boot",
        progress: 70,
        completed: false
      },
      {
        id: 4,
        title: "MySQL",
        progress: 100,
        completed: true
      },
      {
        id: 5,
        title: "DSA",
        progress: 50,
        completed: false
      }
    ];

    setCourses(courseData);

  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  const totalCourses = courses.length;

  const completedCourses = courses.filter(
    (course) => course.completed
  ).length;

  const inProgressCourses =
    totalCourses - completedCourses;

  const completionPercentage =
    totalCourses > 0
      ? Math.round(
          (completedCourses / totalCourses) * 100
        )
      : 0;

  return (
    <div className="dashboard-container">

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <div className="welcome-banner">
          <h1>🎓 Welcome, {user?.name}</h1>
          <p>
            Track your learning progress in real time
          </p>
        </div>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <h3>Total Courses</h3>
          <h2>{totalCourses}</h2>
        </div>

        <div className="stat-card">
          <h3>Completed</h3>
          <h2>{completedCourses}</h2>
        </div>

        <div className="stat-card">
          <h3>In Progress</h3>
          <h2>{inProgressCourses}</h2>
        </div>

        <div className="stat-card">
          <h3>Completion</h3>
          <h2>{completionPercentage}%</h2>
        </div>

      </div>

      <div className="progress-section">

        <h2>📈 Course Progress</h2>

        {courses.map((course) => (

          <div
            key={course.id}
            className="progress-item"
          >

            <div
              style={{
                display: "flex",
                justifyContent: "space-between"
              }}
            >
              <span>{course.title}</span>
              <span>{course.progress}%</span>
            </div>

            <div className="progress-bar">

              <div
                className="progress-fill"
                style={{
                  width: `${course.progress}%`
                }}
              ></div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Dashboard;