import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Student from './components/student'

function App() {

  const [students, setStudents] = useState([
    { name: "Bhavesh", course: "MERN STACK" },
    { name: "Ayushi", course: "AI/ML" },
    { name: "Rohit", course: "DATA SCIENCE" },
    { name: "Pooja", course: "CLOUD COMPUTING" },
  ])


  const [count, setCount] = useState(false);


  // use map to call student component and pass students array
  // const [count, setCount] = useState(0)
  // const [name,setName] = useState("");
  // const [email,setEmail] = useState("");
  // const [age,setAge] = useState(0);


  // console.log("name", name);
  // console.log("email", email);
  // console.log("age", age);


  // const FormSubmit = (e) => {
  //   e.preventDefault();
  //   console.log("form submitted", { name, email, age } );

  // }

  // const [setCount,count] = useState(0)

  console.log("students line no 35", students);

  // useEffect(() => {
  //   // function defination
  // },[]);


  useEffect(() => {
    // function defination

    console.log("useEffect called with count");
  }, [count]);


  // Dependency Array


  // []      -> runs only when components is mounted

  // [count].   -> runs when the value will be changed

  const handleCount = () => {
    setCount(!count);
  }

  return (
    <>
      {/* <h1>hello world</h1>
      <h1>hello world</h1>
       <h1>hello world</h1>
      <h1>hello world</h1>
       <h1>hello world</h1>
      <h1>hello world</h1>
       */}
         // use map to call student component and pass students array



      {students.map((student) => (
        <Student
          key={student.id}
          name={student.name}
          course={student.course}
        />
      ))}

      <h1 style={{ color: 'blue' }}>hello world</h1>
    </>
    // <div>
    // <h1>hello world</h1>
    // <h1>hello world</h1>
    // </div>

    // <h1>hello world</h1>

    // <>
    // <h1>hello world</h1>
    // <p>hello again</p>
    // </>

    // <div>

    //   <button onClick={handleCount}>enable/disable counter</button>

    //   {/* 

    //   <Student name="Bhavesh" course="MERN STACK" />
    //   <Student name="Ayushi" course="AI/ML" /> */}




    //   <ul>
    //     {students.map((student, index) => {

    //       console.log("student line no 50", student.name, index);
    //       // return <li key={index}>{student.name}</li>
    //       return <Student name={student.name} course={student.course} />
    //     })}
    //   </ul>

    // </div>

  )
}



export default App
