import React, { useState, useEffect } from 'react';

const MortgageCalculator = ({ price }) => {
  const [downPayment, setDownPayment] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  useEffect(() => {
    const calculatePayment = () => {
      if (!price || price <= 0) {
        setMonthlyPayment(0);
        return;
      }

      const principal = price - (price * (downPayment / 100));
      const monthlyInterestRate = interestRate / 100 / 12;
      const numberOfPayments = loanTerm * 12;

      if (monthlyInterestRate <= 0 || numberOfPayments <= 0) {
        setMonthlyPayment(principal > 0 ? principal / (numberOfPayments || 1) : 0);
        return;
      }

      const payment =
        principal *
        (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
        (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);

      setMonthlyPayment(payment);
    };

    calculatePayment();
  }, [price, downPayment, interestRate, loanTerm]);

  return (
    <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
      <h3 className="mb-4 text-xl font-semibold text-gray-800">Estimate Monthly Payment</h3>
      <p className="mb-4 text-sm text-gray-600">Use this quick tool to preview your monthly cost before booking a viewing.</p>
      <div className="space-y-4">
        <div>
          <label htmlFor="downPayment" className="block text-sm font-medium text-gray-700">
            Down Payment (%)
          </label>
          <input
            type="number"
            id="downPayment"
            value={downPayment}
            onChange={(e) => setDownPayment(parseFloat(e.target.value) || 0)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="interestRate" className="block text-sm font-medium text-gray-700">
            Interest Rate (%)
          </label>
          <input
            type="number"
            id="interestRate"
            step="0.1"
            value={interestRate}
            onChange={(e) => setInterestRate(parseFloat(e.target.value) || 0)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="loanTerm" className="block text-sm font-medium text-gray-700">
            Loan Term (Years)
          </label>
          <select id="loanTerm" value={loanTerm} onChange={(e) => setLoanTerm(parseInt(e.target.value))} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
            <option>15</option>
            <option>20</option>
            <option>30</option>
          </select>
        </div>
        <div className="rounded-md bg-blue-50 p-4 text-center">
          <p className="text-lg font-semibold text-blue-800">Est. Payment: ${monthlyPayment > 0 ? monthlyPayment.toFixed(2) : '0.00'}/mo</p>
        </div>
      </div>
    </div>
  );
};

export default MortgageCalculator;