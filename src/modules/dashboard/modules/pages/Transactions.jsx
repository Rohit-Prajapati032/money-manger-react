import jsPDF from "jspdf";
import { FaDownload } from "react-icons/fa";
import useTransactionStore from "../store/transactionStore.js";

const Transactions = () => {

  const transactions  = useTransactionStore((state)=>state.transactions);
  // console.log(transactions);

   const downloadPDF = (transaction) => {

    const doc = new jsPDF();
     doc.setFontSize(16);
    doc.text("Transaction Details", 20, 20);
    doc.setFontSize(12);
    doc.text(`ID: ${transaction.id}`, 20, 40);
    doc.text(`Date: ${transaction.date}`, 20, 50);
    doc.text(`Type: ${transaction.type}`, 20, 60);
    doc.text(`Category: ${transaction.category}`, 20, 70);
    doc.text(`Amount: ₹${transaction.amount}`, 20, 80);
    doc.text(`Method: ${transaction.method}`, 20, 90);
    doc.text(`Note: ${transaction.note || "-"}`, 20, 100);

    doc.save(`Transaction-${transaction.id}.pdf`);
    // console.log(doc);
  };
   
  if(transactions.length === 0){
    return <p className="text-center text-muted mt-4">No transactions found.</p>;
  }
  return (
    <div>
      <h3 className="mb-3">Transactions</h3>
      <div className="table-responsive">
        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Payment Method</th>
              <th>Date</th>
              <th>Note</th>
              <th>Pdf </th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(transaction => (
              <tr key={transaction.id}>
                <td>{transaction.id}</td>
                <td>{transaction.type}</td>
                <td>₹{transaction.amount}</td>
                <td>{transaction.category}</td>
                <td>{transaction.method}</td>
                <td>{transaction.date}</td>
                <td>{transaction.note}</td>
                <td
                  className="btn btn-sm s"
                  onClick={() => downloadPDF(transaction)}
                >
                  <FaDownload className="me-2" /> 
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;
