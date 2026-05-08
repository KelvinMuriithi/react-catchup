import {react} from 'react'
function Greeting(){
    const name = "Alice"
    const isAdmin = false
    return (
        <>
        <h1 className="greeting">Hello, {name}</h1>
        {isAdmin && <p>Admin Panel</p>}
        <p className="welcome-message">
            Welcome back {name}
        </p>

        </>
    )
}

export default Greeting;