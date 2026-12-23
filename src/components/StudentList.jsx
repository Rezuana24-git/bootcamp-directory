import StudentCard from "./StudentsCard"

function StudentList ({students}){
    if (students.length === 0){
        return <h3>No students found</h3>
    }
    return(
        students.map((stud)=>(
            <StudentCard
                    student = {stud}
                    key={stud.id}
                />
        ))
    );
}
export default StudentList;