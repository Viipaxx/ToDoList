import { Link } from "react-router-dom"
import NotFoundImage from '../../assets/NotFound.gif'
import './styles.css'

function NotFound() {
    return (
        <div className="not-found-container">

            <img src={NotFoundImage} alt="Page Not Found" className="not-found-img" />

            <h2 className="not-found">Oops! Page Not Found</h2>
            <p className="not-found-p">Dont worry, its not you fault. We suggeest you back to home</p>

            <Link to={'/'} className="not-found-a">Back to Home</Link>
        </div>
    )
}

export default NotFound