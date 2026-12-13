import { useState } from 'react'
import Card from './Card'

const Column = ({ 
    column, 
    columns, 
    cards, 
    onAddCard, 
    onMoveCard, 
    onDeleteCard,
    onRenameColumn,
    onDeleteColumn,
    onUpdateCard
}) => {
    const [cardTitle, setCardTitle] = useState('')
    const [isEditing, setIsEditing] = useState(false)
    const [columnTitle, setColumnTitle] = useState(column.title)
    const sortedCards = [...cards].sort((a,b) => a.position - b.position)

    const handleAddCard = (event) => {
        event.preventDefault()
        if (cardTitle.trim() === '') {
            return
        }
        onAddCard(column.id, cardTitle)
        setCardTitle('')
    }
    
    const startEditing = () => {
        setColumnTitle(column.title)
        setIsEditing(true)
    }

    const handleRename = (event) => {
        event.preventDefault()
        if (columnTitle.trim() === '') {
            return
        }
        onRenameColumn(column.id, columnTitle)
        setIsEditing(false)
    }

    const handleDelete = () => {
        const message = `Delete column "${column.title}" and its ${cards.length} cards?`
        if (window.confirm(message)) {
            onDeleteColumn(column.id)
        }
    }

    return (
        <div className="column">
            <div className='column-header'>
                {isEditing ? (
                    <form onSubmit={handleRename}>
                        <input 
                            value={columnTitle}
                            onChange={(event) => setColumnTitle(event.target.value)}
                        />
                        <button type="submit">Save</button>
                        <button type="button" onClick={() => setIsEditing(false)}>
                            Cancel
                        </button>
                    </form>
                ) : (
                    <div className='column-title'>
                        <h3>{column.title}</h3>
                        <div>
                            <button type="button" onClick={startEditing}>Rename</button>
                            <button type="button" onClick={handleDelete}>Delete</button>
                        </div>
                    </div>
                )}
            </div>
            {sortedCards.map(card => (
                <Card 
                    key={card.id}
                    card={card}
                    columns={columns}
                    onMove={onMoveCard}
                    onDelete={onDeleteCard}
                    onUpdate={onUpdateCard}
                />
            ))}
            <form className="add-card" onSubmit={handleAddCard}>
                <input 
                    value={cardTitle}
                    onChange={(event) => setCardTitle(event.target.value)}
                    placeholder='New card'
                />
                <button type="submit">Add</button>
            </form>
        </div>
    )
}

export default Column