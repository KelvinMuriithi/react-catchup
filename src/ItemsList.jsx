import {react, useState, useEffect} from 'react'

function ItemsList(){
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const controller = new AbortController()
        async function fetchItems(){
            try{
                const response = await fetch("http://localhost:3000/items", {signal: controller.signal})
                const data = await response.json()
                setItems(data)
                setLoading(false)
            }catch(error){
                if(error.name === "AbortError"){
                    console.log("Fetch aborted")
                }else{
                    console.error("Error fetching items:", error)
                }
            }
        }
        fetchItems()
        return () => {
            controller.abort()
        }
    }, [])
    if(loading){
        return <p>Loading...</p>
    }
    return(
        <div>
            <h2>Items List</h2>
            <ul>
                {items.map(item => (
                    <li key={item.id}>{item.title}</li>
                ))}
            </ul>
        </div>
    )
}
export default ItemsList;