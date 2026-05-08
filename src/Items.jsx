import {react, useState} from 'react'

function Items(){
    const [Items, setItems] =useState([]) 

    const addItems = (text) =>{
        setItems(prev => [...prev, {id:Date.now(), text, done:false}])
    }

    const removeItems = (id) => {
        setItems(prev =>prev.filter(item=item.id !== id))
    }

    const toggleDone= (id) =>{
        setItems(prev => prev.map(item=>item.id ===id?
            {...item, done: !item.done}:item)
        )
    }
}