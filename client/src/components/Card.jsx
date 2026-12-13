const Card = ({ card, columns, onMove, onDelete }) => {
    return(
        <div className="card">
            <p>{card.title}</p>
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
        <button type="button" onClick={() => onDelete(card.id)}>
            Delete
        </button>
        </div>
    )
}

export default Card