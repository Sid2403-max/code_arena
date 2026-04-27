import React from 'react';
import { CreditCard, Download, Shield, Clock } from 'lucide-react';

const Billing = () => {
  const invoices = [
    { id: 'INV-2026-0427', date: 'Apr 27, 2026', amount: '$15.00', status: 'Paid' },
    { id: 'INV-2026-0327', date: 'Mar 27, 2026', amount: '$15.00', status: 'Paid' }
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Billing & Subscription</h1>
        <p className="text-gray-400">Manage your subscription, payment methods, and billing history.</p>
      </div>

      {/* Current Plan */}
      <div className="bg-surface/50 border border-border rounded-2xl p-6 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-xl font-bold text-white">CodeArena Pro</h2>
            <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded text-xs font-bold uppercase">
              Active
            </span>
          </div>
          <p className="text-sm text-gray-400 flex items-center gap-2">
            <Clock className="w-4 h-4" /> Next billing date is May 27, 2026
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-white/5 transition-colors">
            Cancel Plan
          </button>
          <button className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-bold transition-colors">
            Update Payment
          </button>
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-surface/50 border border-border rounded-2xl p-6 mb-8">
        <h2 className="text-lg font-bold text-white mb-4">Payment Method</h2>
        <div className="flex items-center justify-between p-4 border border-border rounded-xl bg-black/20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-8 bg-white rounded flex items-center justify-center">
              <span className="text-blue-600 font-bold italic text-sm">VISA</span>
            </div>
            <div>
              <p className="text-white font-medium">•••• •••• •••• 4242</p>
              <p className="text-xs text-gray-500">Expires 12/28</p>
            </div>
          </div>
          <span className="text-xs text-gray-500">Default</span>
        </div>
      </div>

      {/* Billing History */}
      <div className="bg-surface/50 border border-border rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="text-lg font-bold text-white">Billing History</h2>
        </div>
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-500 bg-black/20 border-b border-border">
            <tr>
              <th className="px-6 py-3 font-medium">Invoice</th>
              <th className="px-6 py-3 font-medium">Date</th>
              <th className="px-6 py-3 font-medium">Amount</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium text-right">Receipt</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id} className="border-b border-border/50 hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-mono text-gray-300">{inv.id}</td>
                <td className="px-6 py-4 text-gray-400">{inv.date}</td>
                <td className="px-6 py-4 font-medium text-white">{inv.amount}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded text-xs font-medium">
                    {inv.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-primary hover:text-primary/80 transition-colors">
                    <Download className="w-4 h-4 ml-auto" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Billing;
