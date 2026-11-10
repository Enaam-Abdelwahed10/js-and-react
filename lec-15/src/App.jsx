import {useState} from 'react'

const App = () => {
  const [name, setName]=useState("")
  const [email, setEmail]=useState("")
  return (
    <div className="min-h-screen bg-gray-200 flex justify-center items-center">
      <div className="w-2xl mx-auto bg-white shadow-lg p-4 rounded">
<form action="" className="grid gap-4">
  <div>
    <label htmlFor="name">Name</label>
    <input className="block w-full border border-gray-400 px-3 py-2 mt-1 outline-none focus:border-gray-700 rounded" type="text" id="name" name="name" value={name} onChange={(e)=> setName(e.target.value)} placeholder="Your Name.." />
  </div>
   <div>
    <label htmlFor="email">Email</label>
    <input className="block w-full border border-gray-400 px-3 py-2 mt-1 outline-none focus:border-gray-700 rounded" type="text" id="email" name="email" value={email} onChange={(e)=> setEmail(e.target.value)} placeholder="Your Email.." />
    {email}
  </div>
  <button className="bg-teal-600 text-white p-2 w-full block rounded cursor-pointer duration-200 hover:bg-teal-700">Send</button>
</form>
      </div>
      
    </div>
  )
}

export default App


