import React, { useState } from 'react'

const Changing = () => {



    const [num, setnum] = useState(0);

    function increase() {
        console.log("hi")
        setnum(num + 1)
    }
    function decrease() {
        console.log("hi")
        setnum(num - 1)
    }


    return (
        <div className='bg-blue-200 max-w-sm rounded-xl shadow-lg hover:shadow-2xl transition h-48 w-96 p-5 flex flex-col justify-evenly'>
            <div className='w-100% text-center bg-blue-100 p-2 rounded-3xl font-bold text-2xl '>{num}</div>
            <div className='flex justify-evenly'>
                <button className='bg-purple-500 w-30 font-bold space-x-2.5 p-2 text-cyan-50 rounded-2xl
                ' onClick={increase}>Increse</button>
                <button className='bg-purple-500 w-30 font-bold space-x-2.5 p-2 text-cyan-50 rounded-2xl
                ' onClick={decrease}>Decrease</button>
            </div>
        </div>
    )
}

export default Changing
