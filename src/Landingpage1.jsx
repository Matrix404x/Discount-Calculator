import React, { useState } from 'react';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { newPrice, amountSaved, priceDifference } from './calculation.js';
import './landingpage.css'

import 'bootstrap/dist/css/bootstrap.min.css'; // ✅ make sure Bootstrap is loaded

function Landingpage1() {
  const [amount, setAmount] = useState('');
  const [discount, setDiscount] = useState('');
  const [results, setResults] = useState({
    newPrice: 0,
    amountSaved: 0,
    priceDifference: 0,
  });

  const handleCalculate = () => {
    const original = parseFloat(amount);
    const discountRate = parseFloat(discount) / 100;

    if (!isNaN(original) && !isNaN(discountRate)) {
      setResults({
        newPrice: newPrice(original, discountRate),
        amountSaved: amountSaved(original, discountRate),
        priceDifference: priceDifference(original, discountRate),
      });
    } else {
      alert('Please enter valid numbers!');
    }
  };

  const handleReset = () => {
    setAmount('');
    setDiscount('');
    setResults({ newPrice: 0, amountSaved: 0, priceDifference: 0 });
  };

  return (
    <div className="container text-center mt-5">
      <h1 className="mb-3 fw-bold text-primary">Discount Calculator</h1>
      <p className="text-muted mb-5">
        "Calculate your savings in seconds! The ultimate discount calculator at your fingertips."
      </p>

      {/* Row */}
      <div className="row align-items-start justify-content-center">
        {/* Left Column */}
        <div className="col-12 col-md-6 p-4 border rounded shadow-sm mx-2">
          <img
            src="https://cdn.dribbble.com/users/2613050/screenshots/7347945/discount_logo.gif"
            alt=""
            className="img-fluid mb-3"
            style={{ width: '100px' }}
          />
          <h2 className="fw-semibold">Amount Paid</h2>

          <div className="mt-4">
            <h4 className="text-secondary">New Price</h4>
            <h2 className="text-dark fw-bold">₹{results.newPrice.toFixed(2)}</h2>
          </div>

          <div className="row mt-4">
            <div className="col-6">
              <h6>Amount Saved</h6>
              <h4>₹{results.amountSaved.toFixed(2)}</h4>
            </div>
            <div className="col-6">
              <h6>Price Difference</h6>
              <h4>₹{results.priceDifference.toFixed(2)}</h4>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-12 col-md-5 p-4">
          <img
            src="https://i.pinimg.com/564x/2d/7d/68/2d7d6855709e85cadc9fc7166416f214.jpg"
            alt=""
            className="img-fluid mb-4"
            style={{ width: '220px', borderRadius: '10px' }}
          />

          <div className="text-start">
            <h5>Amount (₹)</h5>
            <input
              type="number"
              placeholder="Enter Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="form-control mb-3"
            />

            <h5>Discount (%)</h5>
            <input
              type="number"
              placeholder="Enter Discount"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              className="form-control mb-4"
            />

            <Stack direction="row" spacing={2} justifyContent="center">
              <Button variant="contained" onClick={handleCalculate}>
                CALCULATE
              </Button>
              <Button variant="outlined" onClick={handleReset}>
                RESET
              </Button>
            </Stack>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Landingpage1;
