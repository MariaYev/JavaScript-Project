import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import RecoveryPassword from './pages/auth/RecoveryPassword';

import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import BillPayment from './pages/BillPayment';
import Services from './pages/Services';
import Mailbox from './pages/Mailbox';
import MoneyTransfer from './pages/MoneyTransfer';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/recovery-password" element={<RecoveryPassword />} />

      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/transactions" element={<Transactions />} />
      <Route path="/bill-payment" element={<BillPayment />} />
      <Route path="/services" element={<Services />} />
      <Route path="/mailbox" element={<Mailbox />} />
      <Route path="/money-transfer" element={<MoneyTransfer />} />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
