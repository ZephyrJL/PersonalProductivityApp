import { Link } from "react-router-dom"
export default function NavBar() {
    return (
        <nav>
            <Link to="/">Home</Link>
            <Link to="/notes">Notes</Link>
            <Link to="/tasks">Tasks</Link>
        </nav>
    )
}