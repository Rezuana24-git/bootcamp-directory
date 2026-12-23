function StudentCard ({student}){
    return(
        <>
        <img src={student.avatar} alt={student.name} />
        <h2>Name:{student.name}</h2>
        <p>Email:{student.email}</p>
        <p>Course:{student.course}</p>
        <p>ID:{student.id}</p>
        </>
    );
}
export default StudentCard;