import React, { useState, useEffect } from 'react';
import { ledgerService } from '../../services/ledger.service';
import { customerService } from '../../services/customer.service';
import Table from '../../components/common/Table';
import Select from '../../components/common/Select';
import Button from '../../components/common/Button';
import { Printer, Download, BookOpen, Filter } from 'lucide-react';

const LedgerView = () => {
  const [ledger, setLedger] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [selectedCustId, setSelectedCustId] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchLedger = () => {
    setLoading(true);
    ledgerService.getByCustomer(selectedCustId).then(res => {
      setLedger(res.data || []);
    }).finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchLedger();
    customerService.getAll().then(res => setCustomers(res.data || []));
  }, [selectedCustId]);

  const columns = [
    { header: 'Date', accessor: 'date', cell: (r) => <span className="font-mono text-xs">{r.date}</span> },
    { header: 'Customer Shop', accessor: 'customerName', cell: (r) => <span className="font-bold text-slate-800">{r.customerName}</span> },
    { header: 'Particulars / Description', accessor: 'description' },
    {
      header: 'Debit (₹)',
      accessor: 'debit',
      cell: (r) => r.debit > 0 ? <span className="text-rose-700 font-semibold">₹{r.debit.toLocaleString()}</span> : '-'
    },
    {
      header: 'Credit (₹)',
      accessor: 'credit',
      cell: (r) => r.credit > 0 ? <span className="text-emerald-700 font-semibold">₹{r.credit.toLocaleString()}</span> : '-'
    },
    {
      header: 'Closing Balance',
      accessor: 'balance',
      cell: (r) => <span className="font-extrabold text-slate-900">₹{r.balance.toLocaleString()}</span>
    }
  ];

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-4 rounded border border-slate-200 shadow-xs print:hidden">
        <div>
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Customer General Ledger</h2>
          <p className="text-2xs text-slate-500">Audit trail of invoice debits, payment credits and running balances</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" icon={Printer} onClick={() => window.print()}>
            Print Statement
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-3 bg-white p-3 rounded border border-slate-200 print:hidden">
        <div className="w-full sm:w-80">
          <Select
            label="Filter Account by Customer Shop"
            placeholder="All Customer Accounts"
            value={selectedCustId}
            onChange={(e) => setSelectedCustId(e.target.value)}
            options={customers.map(c => ({ label: `${c.shopName} (${c.ownerName})`, value: c.id }))}
          />
        </div>
      </div>

      <Table columns={columns} data={ledger} loading={loading} emptyMessage="No ledger transactions found." />
    </div>
  );
};

export default LedgerView;
