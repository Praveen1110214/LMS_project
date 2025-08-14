import { Link } from "react-router-dom";
import '../styles/homepage.css';
function HomePage() {
  return (
    <div className="home-container">
      <h1>Library Management System</h1>
      <ul>
        <li><Link to="/members">Members</Link></li>
        <li><Link to="/book">Books</Link></li>
        <li><Link to="/staff">Staff</Link></li>
        <li><Link to="/transaction">Transactions</Link></li>
        <li><Link to="/fines">Fines</Link></li>
        <li><Link to="/add-member">Add Member</Link></li>
        <li><Link to="/add-book">Add Book</Link></li>
        <li><Link to="/add-staff">Add Staff</Link></li>
        <li><Link to="/add-transaction">Add Transaction</Link></li>
        <li><Link to="/add-fine">Add Fine</Link></li>

      </ul>
    </div>
  );
}

export default HomePage
