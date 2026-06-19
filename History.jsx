import { useMemo, useState } from 'react';
import { formatCurrency, formatDateTime, getTransactions } from '../utils/storage';

function History({ currentUser }) {
  const [search, setSearch] = useState('');
  const [amountFilter, setAmountFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  const filteredTransactions = useMemo(() => {
    const allTransactions = getTransactions().filter(
      (item) => item.senderAccount === currentUser?.accountNumber || item.receiverAccount === currentUser?.accountNumber,
    );

    return allTransactions.filter((item) => {
      const matchesSearch = [item.receiverName, item.transactionId, item.senderName]
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesAmount = !amountFilter || Number(item.amount) >= Number(amountFilter);
      const matchesDate = !dateFilter || item.date.startsWith(dateFilter);
      return matchesSearch && matchesAmount && matchesDate;
    });
  }, [amountFilter, currentUser?.accountNumber, dateFilter, search]);

  return (
    <section className="page-shell history-page">
      <div className="history-toolbar">
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search receiver, sender, or ID" />
        <input value={amountFilter} onChange={(event) => setAmountFilter(event.target.value)} placeholder="Min amount" type="number" />
        <input value={dateFilter} onChange={(event) => setDateFilter(event.target.value)} type="date" />
      </div>

      <div className="card-block table-card">
        <h2>Transaction History</h2>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Receiver</th>
              <th>Amount</th>
              <th>Transaction ID</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan="5">No matching transactions found.</td>
              </tr>
            ) : (
              filteredTransactions.map((item) => (
                <tr key={item.transactionId}>
                  <td>{formatDateTime(item.date)}</td>
                  <td>{item.receiverName}</td>
                  <td>{formatCurrency(item.amount)}</td>
                  <td>{item.transactionId}</td>
                  <td>{item.status}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default History;
