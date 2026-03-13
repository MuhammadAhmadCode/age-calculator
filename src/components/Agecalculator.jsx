import React, { useState } from 'react'
import { set } from 'react-hook-form'

const Agecalculator = () => {
    let [age, setAge] = useState("0")
    const [birthDate, setBirthDate] = useState("")

    const CalculateAge = () => {
        let today = new Date()
        let birth = new Date(birthDate)
        let fyear = today.getFullYear() - birth.getFullYear()
        if(fyear<= 0){
            setAge("Please give right Input!")
        }

        if(isNaN(fyear)){
            setAge("Please Enter a valid Num!")
        }
        else{
            setAge(fyear)
        }
    }

    const ResetAge = () => {
        setBirthDate("")
        setAge(0)
    }

    const keyDown = (e) => {
        if (e.key === "Enter") {
            CalculateAge()
        }
    }

    return (
        <div className='h-screen flex justify-center items-center min-w-screen bg-blue-950'>
            <div className='h-[70%] rounded-2xl w-[80%] bg-blue-800 drop-shadow-xl drop-shadow-white'>
                <h1 className='text-center md:text-3xl text-shadow-white text-xl  text-white mt-4 font-bold'>Age Calculator</h1>
                <div className='flex md:justify-around items-center flex-col md:flex-row'>
                    <div className='flex gap-5 flex-col'>
                        <h2 className='md:text-3xl text-xl text-center text-white mt-4 font-bold'>Your Birth Date</h2>
                        <input onKeyDown={keyDown} value={birthDate} onChange={(e) => setBirthDate(e.target.value)} className='border-2 border-green-300 p-3 rounded-2xl bg-green-700 text-white text-xl px-5' type="date" name="" id="" />
                        <div className='flex gap-5'>
                            <button onClick={CalculateAge} className='bg-blue-900 drop-shadow-lg drop-shadow-white text-white cursor-pointer p-3 px-5 rounded-2xl'>Calculate</button>
                            <button onClick={ResetAge} className='bg-blue-900 drop-shadow-lg drop-shadow-white text-white cursor-pointer p-3 px-5 rounded-2xl'>Reset</button>
                        </div>
                    </div>
                    <div className="bg-violet-700 rounded-3xl drop-shadow-lg pb-4 drop-shadow-white  w-[50%] mt-4 flex items-center gap-7 flex-col">
                        <h1 className='md:text-4xl text-xl text-white font-bold pt-3'>Your Age</h1>
                        <h2 className='text-blue-950 font-bold text-shadow-lg text-shadow-white bg-violet-800 p-2  md:p-4 rounded-2xl text-center text-3xl'>{age}</h2>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Agecalculator
