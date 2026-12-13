import { useState } from 'react'
import Card from './Card'

const Column = ({ column, columns, cards, onAddCard, onMoveCard, onDeleteCard }) => {
    const [title, setTitle] = useState('')
    const sortedCards = [...cards].sort((a,b) => a.position - b.position)

    const handleSubmit = (event) => {
        event.preventDefault()
        if (title.trim() === '') {
            return
        }
        onAddCard(column.id, title)
        setTitle('')
    }
    
    return (
        <div className="column">
            <h3>{column.title}</h3>
            {sortedCards.map(card => (
                <Card 
                    key={card.id}
                    card={card}
                    columns={columns}
                    onMove={onMoveCard}
                    onDelete={onDeleteCard}
                />
            ))}
            <form onSubmit={handleSubmit}>
                <input 
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder='New card'
                />
                <button type="submit">Add</button>
            </form>
        </div>
    )
}

export default Column