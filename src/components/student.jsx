function Student({ name, course }) {
//   const [counter, setCounter] = useState([])

    console.log("props line no 2", { name, course });
    return (
        <div>
            <h2>{name}</h2>
            <p>{course}</p>
        </div>
    )
}

export default Student;