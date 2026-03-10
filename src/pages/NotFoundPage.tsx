import { Link } from 'react-router-dom';

function NotFoundPage() {
    return (
        <div>
            Error 404: Page not found.
            <Link to="/"></Link>
        </div>
    );
}

export default NotFoundPage;
