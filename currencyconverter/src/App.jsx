import { useState } from 'react'
import { InputBox } from './assets/components'
import useCurrencyinfo from './assets/hooks/useCurrencyinfo'
import './App.css'

function App() {
  const [amount , setamount] = useState(0)
  const [from , setfrom ] = useState("usd")
  const [to , setTo] = useState("inr")
  const [amountChange,setamountChange] = useState(0)

  const Currencyinfo = useCurrencyinfo(from)
  const options = Object.keys(Currencyinfo)

  const swap = () => {
    setfrom(to)
    setTo(from)
    setConvertedamount(amount)
  }
  const Convert =() => {
  setConvertedamount(amount *Currencyinfo[to])
  }
  return (
    <>
    <h1 className="text-3xl bg-orange-500 text-black">Currency converter</h1>
    </>
  )
}

export default App
