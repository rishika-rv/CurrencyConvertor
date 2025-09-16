 // currencies api https://api.frankfurter.app/currencies
// conversion api https://api.frankfurter.app/latest?amount=1&from=USD&to=INR

import Dropdown from "./Dropdown";
import "./Input.css";
import { useState, useEffect } from "react";

export default function Input() {
  const [currencies, setCurrencies] = useState([]);
  const [amount, setAmount] = useState(1);
  const [fromCurr, setFromCurr] = useState("USD");
  const [toCurr, setToCurr] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [converting, setConverting] = useState(false); //it has boolean value to show loading state when conversion is in progress.

  // fetch available currencies
  const fetchCurr = async () => {
    try {
      const response = await fetch("https://api.frankfurter.app/currencies");
      const data = await response.json();
      setCurrencies(Object.keys(data)); //Object.keys(data) extracts just the currency codes (like USD, INR, EUR).
    } catch (error) {
      console.log("Error Fetching", error);
    }
  };

  // conversion logic
  const convertCurr = async () => {
    if (fromCurr === toCurr) 
      {
      setConvertedAmount(amount); //If the “from” and “to” currencies are the same, it just returns the same amount.
      return;
    }
    setConverting(true);
    try {
      const res = await fetch(
        `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurr}&to=${toCurr}`
      );
      const data = await res.json();
      setConvertedAmount(data.rates[toCurr]);
    } catch (err) {
      console.error("Error converting currency", err);
    } finally {
      setConverting(false);
    }
  };

  // swap button logic
  const swapCurrencies = () => {
    const prev = fromCurr;
    setFromCurr(toCurr);
    setToCurr(prev);
  };

  useEffect(() => {
    fetchCurr();
  }, []);

  return (
    <>
      <div className="box">
        <div>
          <h2>CURRENCY CONVERTER</h2>
          <div>
            <Dropdown
              currencies={currencies}
              selected={fromCurr}
              onChange={setFromCurr}
              title="From:"
            />

            {/* swap currency button */}
            <button
              type="button"
              onClick={swapCurrencies}
              aria-label="swap currencies"
              className="swap-btn"
            >
              ⇄
            </button>

            <Dropdown
              currencies={currencies}
              selected={toCurr}
              onChange={setToCurr}
              title="To:"
            />
          </div>

          <label htmlFor="input">Amount</label>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            type="number"
            id="input"
          />
        </div>

        <div>
          <button onClick={convertCurr} disabled={converting}>
            {converting ? "Converting..." : "Convert"}
          </button>
        </div>

        <div className="result">
          {convertedAmount != null
            ? `${amount} ${fromCurr} = ${convertedAmount} ${toCurr}`
            : "Converted amount"}
        </div>
      </div>
    </>
  );
}