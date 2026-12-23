import StudentCard from "./StudentsCard"

function StudentList ({students}){
    if (students.length === 0){
        return <h3 className="no-students">No students found</h3>
    }
    return(
        <div className="list">
            {students.map((stud)=>(
            <StudentCard student = {stud} key={stud.id} />
            ))}
        </div>  
    );
}
export default StudentList;