import {react} from 'react'
//without destructuring
// function Card(props){
//  return <h2>{props.title}</h2>
// }

function Card({title, publisher, author}){
    return(
        <div>
            <h2>Book title: { title}</h2>
            <p>Book Publisher: {publisher}</p>
            <p>Book Author: {author}</p>
        </div>
    )
}
export default Card;