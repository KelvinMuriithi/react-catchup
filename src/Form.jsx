import {react, useState} from 'react'
function Form(){
    const [name, setName] = useState([])
    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Submitted name:", name)
        alert(`Hello, ${name}`)
    }
    return <form onSubmit={handleSubmit}>
        <input type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        />
        <button type="submit">Submit</button>
        </form>
}
export default Form;
