import { useEffect, useState } from 'react'
import axios from 'axios';
import './App.css'

function App() {
  const [amount,setamount] = useState(1);
  const [fromCurrency,setFromCurrency] = useState("INR");
  const [toCurrency,setToCurrency] = useState("USD");
  const [convertedAmount,setconvertedAmount]=useState(0);
  const [exchangeRate,setExchangeRate]=useState(null);
  useEffect(()=>{
    const getExchangerate=async()=>{
      try{
        let url=`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`;
        const res=await axios.get(url);
        setExchangeRate(res.data.rates[toCurrency]);
      }catch(error){
        console.error("Error fetching exchange rate:",error);
      }   
     }
    getExchangerate();
    },[fromCurrency,toCurrency]);

    useEffect(()=>{
      if (exchangeRate!==null){
        setconvertedAmount((amount*exchangeRate).toFixed(2))
      }
    },[amount,exchangeRate]);
     const handleAmountChange=(e)=>{
      const value=parseFloat(e.target.value);
      setamount(isNaN(value)?0:value);
     }
     const HandleFromCurrency=(e)=>{
      setFromCurrency(e.target.value);
     }
      const HandleToCurrency=(e)=>{
      setToCurrency(e.target.value);
     }
  return (
    <>
      <div className="Currency-Converter">
        <div className="box"></div>
        <div className="data">
          <h1>CURRENCY CONVERTER</h1>
          <div className="input-container">
            <label htmlFor="amt">Amount : </label>    
            <input type="number" id='amt' value={amount} onChange={handleAmountChange}/>
          </div>
          <div className="input-container">
            <label htmlFor="fromCurrency">From Currency : </label>
            <select id="fromCurrency" value={fromCurrency} onChange={HandleFromCurrency}>
              <option value="USD" >USD - United States Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound Sterling</option>
              <option value="JPY">JPY - Japanese Yen</option>
              <option value="AUD">AUD - Australian Dollar</option>
              <option value="CNY">CNY - Chinese Yuan</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="BRL">BRL - Brazilian Real</option>
              <option value="INR">INR - Indian Rupee</option>
              <option value="ZAR">ZAR - South Afrcan Rand</option>
              </select>
          </div>
           <div className="input-container">
            <label htmlFor="toCurrency">To Currency : </label>
            <select id="toCurrency" value={toCurrency} onChange={HandleToCurrency}>
              <option value="USD">USD - United States Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound Sterling</option>
              <option value="JPY">JPY - Japanese Yen</option>
              <option value="AUD">AUD - Australian Dollar</option>
              <option value="CNY">CNY - Chinese Yuan</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="BRL">BRL - Brazilian Real</option>
              <option value="INR">INR - Indian Rupee</option>
              <option value="ZAR">ZAR - South Afrcan Rand</option>
              </select>
          </div>
          <div className="result">
            <p>{amount} {fromCurrency} is equal to {convertedAmount} {toCurrency}</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
