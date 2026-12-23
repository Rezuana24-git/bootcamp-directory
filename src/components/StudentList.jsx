import StudentCard from "./StudentsCard"

function StudentList ({students}){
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