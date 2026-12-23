import './App.css'
import Header from './components/Header'
import SearchBar from './components/SearchBar';
import StudentList from './components/StudentList';
import { useState } from 'react';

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
    avatar : "https://i.pravatar.cc/150?img=4"
  }, 
  {
    name : "Natan Shiferaw",
    id : "Ugr/38765/15",
    email: "natishiferaw@gmail.com",
    course: "Typescript",
    avatar : "https://i.pravatar.cc/150?img=7"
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
  const [students ,setStudents] = useState (initialStudents);
  const [search , setSearch] = useState("")
  let filteredStudents = students.filter((s)=> s.name.toLowerCase().includes(search.toLowerCase()) || s.course.toLowerCase().includes(search.toLowerCase()))
  return (
    <>
      <Header />
      <SearchBar search= {search} onSearchChange={setSearch}/>
      <StudentList students={filteredStudents}/>
    </>
    
  );
}

export default App
