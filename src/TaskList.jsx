import {react} from 'react'

const tasks = [
    {id:1, name:"Learn React" , studentName:"Erika"},
    {id:2, name:"DO summative assessments.", studentName:"Joshua"},
    {id:3,  name:"Graduate", studentName:"Nasra"}
]

function TaskList(){
    return(
        <div>
            <ul>
                {tasks.map(task=>(
                    <li key={task.id}>
                       <b>Task name:</b> {task.name} |
                       <b>Task owner: </b> {task.studentName}
                        </li>
                ))}
            </ul>
        </div>
    )
}
export default TaskList;