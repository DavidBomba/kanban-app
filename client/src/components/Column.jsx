import Card from './Card'

const Column = ({ column, cards }) => {
    const sortedCards = [...cards].sort((a,b) => a.position - b.position)

    return (
        <div className="column">
            <h3>{column.title}</h3>
            {sortedCards.map(card => (
                <Card key={card.id} card={card} />
            ))}
        </div>
    )
}

export default Column