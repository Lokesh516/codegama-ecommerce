import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addMoney } from "../redux/walletSlice";
import WalletTransaction from "../components/WalletTransaction";
import Navbar from "../components/Navbar";
import "./WalletPage.css";

export default function WalletPage() {
  const wallet = useSelector(state => state.wallet);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState("");

  const addMoneyHandler = () => {
    if (!isNaN(amount) && amount > 0) {
      dispatch(addMoney(Number(amount)));
      setAmount("");
    }
  };

  return (
    <div className="wallet-page">
      <Navbar />
      <h2>Wallet Balance: ${wallet.balance}</h2>
      <input 
        placeholder="Amount" 
        value={amount} 
        onChange={e => setAmount(e.target.value)} 
      />
      <button onClick={addMoneyHandler}>Add Money</button>
      <h3>Transactions:</h3>
      {wallet.transactions.map((txn, i) => <WalletTransaction key={i} txn={txn} />)}
    </div>
  );
}
