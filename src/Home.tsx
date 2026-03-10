import './Home.css'
import { Link } from 'react-router-dom'

function HomePage() {
    return (
        <div>
            <h1>Welcome to Common Ledger!</h1>
            <Link to="/expenses">
                <button>Go to Expenses.</button>
            </Link>
        </div>
    )
}

export default HomePage
