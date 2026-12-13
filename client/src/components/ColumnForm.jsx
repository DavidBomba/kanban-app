import { useState } from "react";
const ColumnForm = ({ onAddColumn }) => {
    const [title, setTitle] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        if (title.trim() === '') {
            return
        }
        onAddColumn(title)
        setTitle('')
    }

    return(
        <form className="column-form" onSubmit={handleSubmit}>
            <input 
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="New column"
            />
            <button type="submit">Add column</button>
        </form>
    )
}

export default ColumnForm