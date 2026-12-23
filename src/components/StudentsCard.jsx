function StudentCard ({student}){
    return(
        <div className="card">
        <img src={student.avatar} alt={student.name} />
        <h2>Name:{student.name}</h2>
        <p className="email">Email:{student.email}</p>
        <p>Course:{student.course}</p>
        <p>ID:{student.id}</p>
        </div>
    );
}
export default StudentCard;