import { useState, useCallback,useEffect,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


function App() {
  const [length, setlength] = useState(12);
  const [number, setnumber] = useState(false);
  const [character, setcharacter] = useState(false);
  const [Password, setpassword] = useState("")

  // use of the useRef hook
  const passwordref = useRef(null)


  const passwordgenerator = useCallback(() => {
     let pass =""
     let str ="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
     if (number) {
      str += "0123456789"
     }
     if (character) {
      str += "!@#$%^&*-_+=[]{}~`"
     }

     for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random()*str.length + 1)
      pass += str.charAt(char)
      
     }

     setpassword(pass)
     },[length,number,character,setpassword])

     const copyPasswordToClipboard = useCallback(() => {
      passwordref.current?.select();
      passwordref.current?.setSelectionRange(0,20)
     },
     window.navigator.clipboard.writeText(Password)
     [Password])

     useEffect(() => {
      passwordgenerator()
     }, [length,number,character])
    return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8
      text-orange-500 bg-gray-700'>
        <h1 className='text-white text-center my-3'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden my-4 mb-4'>
          <input 
          type="text" 
          value={Password}
          className='outline-none w-full py-1 px-3 '
          placeholder='password'
          readOnly
          ref={passwordref}
          />
          <button 
          onClick={copyPasswordToClipboard}
          className='outline-none bg-blue-700 text-white
          px-3 py-0.5 shrink-0 '>copy</button>
        </div>
       <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'></div>
        <input type="range" 
        min={6}
        max={100}
        value={length}
        className='cursor-pointer'
        onChange={(e) => setlength(Number(e.target.value))}
        />
       <label>length:{length}</label>
         <div className='flex items-center '>
        <input type="checkbox"
        defaultChecked={number}
        id='numberInput'
        onChange={() => {
          setnumber((prev) => !prev);
        }}
        />
        <label htmlFor="numberInput" />Numbers<label/>
       </div>
       <div className='flex items-center gap-x-1'>
        <input type="checkbox"
        id='characterInput'
        onChange={() => {
          setcharacter((prev) => !prev);
        }}
        />
        <label htmlFor="numberInput" />Character<label/>
        
       </div>
       
       </div>
      </div>
    </>
  )
}

export default App
