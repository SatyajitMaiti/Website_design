import { useParams } from "react-router-dom";

const TodoDetails = ()=>{
    const {id} = useParams();
    return(
        <>
        <p> Todo ID is : {id}</p>
        </>
    )

}

export default TodoDetails;