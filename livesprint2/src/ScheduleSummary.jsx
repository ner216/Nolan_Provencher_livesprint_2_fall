
const ScheduleSummary = ({ courses, onRemoveCourse }) => {
    const total = courses.reduce((sum, item) => sum + (item.credits), 0);
    if (courses.length === 0) {
        return (
            <p>No courses selected yet</p>
        );
    } else {
        return (
            <section>
                <h2>Summary</h2>
                <ul>
                    {courses.map((course) => (
                    <li key={course.id}>
                        <span>
                        <strong>{course.code}</strong> — {course.title} ({course.credits}{" "}
                        cr)
                        </span>
                        <button type="button" onClick={() => onRemoveCourse(course)}>Remove</button>
                    </li>
                    ))}
                </ul>
                <div className="total">
                    <span>Total Credits: </span>
                    <span>{total}</span>
                </div>
            </section>
        )
    }
}

export default ScheduleSummary;
