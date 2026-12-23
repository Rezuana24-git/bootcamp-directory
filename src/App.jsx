import './App.css'
import Header from './components/Header'
import StudentCard from './components/StudentsCard';
const initialStudents = [
  {
    name : "Samuel Alemu",
    id : "Ugr/37685/17",
    email: "samuelalemu@gmail.com",
    course:"Html",
    avatar : "https://i.pravatar.cc/150?img=1"
  },
  {
    name : "Bezawit Alemu",
    id : "Ugr/35685/12",
    email: "bezawit@gmail.com",
    course: "Css",
    avatar : "https://i.pravatar.cc/150?img=2"
  },
  {
    name : "Loza Shiferaw",
    id : "Ugr/36752/17",
    email: "lina@gmail.com",
    course: "Javascript",
    avatar : "https://i.pravatar.cc/150?img=3"
  }, 
  {
    name : "Natan Shiferaw",
    id : "Ugr/38765/15",
    email: "natishiferaw@gmail.com",
    course: "Typescript",
    avatar : "https://i.pravatar.cc/150?img=4"
  }, 
  {
    name : "Hermela Dereje",
    id : "Ugr/36453/18",
    email: "hermidereje@gmail.com",
    course: "React",
    avatar : "https://i.pravatar.cc/150?img=5"
  }
]
function App() {
  return (
    <>
      <Header />
      <StudentCard student={initialStudents[0]}/>
    </>
    
  );
}

export default App
