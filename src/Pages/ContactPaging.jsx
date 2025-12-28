import React from 'react'

const ContactPaging = () => {
  function handleFormSubmit(formData){
 const formInputData = Object.fromEntries(formData.entries());
    console.log(formInputData);
  }
  return (
    <div>
      <form action={handleFormSubmit} className='flex justify-center flex-col items-center'>
  <h1 className='font-bold text-5xl text-center py-5'>Contact Page</h1>

<div className="  flex w-[380px]  flex-col">
            <input
            type="text"
            className="m-1 px-7 py-2 border-1 rounded"
            placeholder="enter your name"
            name="username"
            required
            autoComplete="off"
          />

          <input
            type="email"
           className="m-1 px-7 py-2 border-1 rounded"
            placeholder="Enter you email"
            name="email"
            required
            autoComplete="off"
          />

          <textarea
            className="m-1 px-7 py-2 h-[170px] border-1 rounded"
            placeholder="Enter your message"
            name="message"
            required
            autoComplete="off"
          ></textarea>

          <button className='m-1 px-7 py-2 border-1 rounded font-bold' type="submit" value="send" style={{
   background:
        "linear-gradient(135deg, #000000 0%, #0b0f14 50%, #141821 100%)",
      boxShadow: "0 25px 60px rgba(0,0,0,0.8)",}} >
            Send
          </button>
</div>
        </form>
    </div>
  )
}

export default ContactPaging
