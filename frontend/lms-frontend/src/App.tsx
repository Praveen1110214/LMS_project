import { BrowserRouter, Routes, Route } from "react-router-dom";
import MembersList from "./components/memberlist";
import AddMemberForm from "./components/Forms/addMemberForm";
import HomePage from "./Pages/homepage";
import BooksList from "./components/bookList";
import AddBookForm from "./components/Forms/addBookForm";
import StaffList from "./components/staffList";
import AddStaffForm from "./components/Forms/addStaffForm";
import TransactionsList from "./components/transactionList";
import AddTransactionForm from "./components/Forms/addTransactionForm";
import FinesList from "./components/fineList";
import AddFineForm from "./components/Forms/addFineForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/members" element={<MembersList />} />
        <Route path="/add-member" element={<AddMemberForm />} />
        <Route path="/book" element={<BooksList/>}/>
        <Route path="/add-book" element={<AddBookForm/>}/>
        <Route path="/staff" element={<StaffList/>}/>
        <Route path="/add-staff" element={<AddStaffForm/>}/>
        <Route path="/transaction" element={<TransactionsList/>}/>
        <Route path="/add-transaction" element={<AddTransactionForm/>}/>
        <Route path="/fines" element={<FinesList/>}/>
        <Route path="/add-fine" element={<AddFineForm/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;