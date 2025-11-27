export default function NoteCard({ title, content }) {
    return (
        <div className="note-card">
            <h2>{title}</h2>
            <p>{content}</p>
        </div>
    )
}