import { Link } from "react-router-dom";
import "./css/notes.css"

function NavBar() {
  return (
    <div className="links">
      <Link to="/" className="li1">Home ||</Link>
      <Link to="/Notes" className="li2">Evaluation ||</Link>
     
    </div>
  );
}

export default NavBar;