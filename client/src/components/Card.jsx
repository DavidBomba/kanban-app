import { useState } from "react"

const toInputDate = (dueDate) => (dueDate ? dueDate.slice(0, 10) : '') 

const Card = ({ card, columns, onMove, onDelete, onUpdate }) => {
    const [isEditing, setIsEditing] = useState(false)
    const [title, setTitle] = useState(card.title)
    const [description, setDescription] = useState(card.description)
    const [dueDate, setDueDate] = useState(toInputDate(card.dueDate))

    const startEditing = () => {
        setTitle(card.title)
        setDescription(card.description)
        setDueDate(toInputDate(card.dueDate))
        setIsEditing(true)
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        if(title.trim() === '') {
            return
        }
        onUpdate(card.id, {
            title,
            description,
            dueDate: dueDate === '' ? null : dueDate
        })
        setIsEditing(false)
    }

    if (isEditing) {
        return (
            <form className="card" onSubmit={handleSubmit}>
                <input 
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="Title"
                />
                <textarea 
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Description"
                    rows='3'
                />
                <input
                    type="date"
                    value={dueDate}
                    onChange={(event) => setDueDate(event.target.value)}
                />
                <div className="card-actions">
                    <button type="submit">Save</button>
                    <button type="button" onClick={() => setIsEditing(false)}>
                        Cancel
                    </button>
                </div>
            </form>
        )
    }

    return(
        <div className="card">
            <p>{card.title}</p>
            {card.description && <p className="card-description">{card.description}</p>}
            {card.dueDate && <p className="card-due">Due: {toInputDate(card.dueDate)}</p>}
            <select
                value={card.column}
                onChange={(event) => onMove(card.id, event.target.value)}
            >
                {columns.map((column) => (
                    <option key={column.id} value={column.id}>
                        {column.title}
                    </option>
                ))}
            </select>
            <div className="card-actions">
                <button type="button" onClick={startEditing}>Edit</button>
                <button type="button" onClick={() => onDelete(card.id)}>Delete</button>
            </div>
        </div>
    )
}

export default Card