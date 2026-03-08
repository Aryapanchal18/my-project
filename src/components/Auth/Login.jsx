import { useState } from "react"

const Login = ({ handleLogin }) => {

    const [email,setemail] = useState('')
    const [password,setpassword] = useState('')
    const submitHandler = (e) => {
        e.preventDefault()
        handleLogin(email,password)

       setemail('')
       setpassword('')
}
     


  return (
    
<div className="flex h-screen w-screen items-center justify-center bg-gradient-to-br from-gray-900 to-black">
  <div className="flex flex-col items-center justify-center bg-gray-800/80 backdrop-blur-md border border-emerald-500 rounded-2xl p-10 shadow-2xl w-96">
    <h1 className="text-3xl font-extrabold text-white mb-8">Login</h1>
    <form onSubmit={submitHandler} className="flex flex-col w-full">
      <input
        value={email}
        onChange={(e) => setemail(e.target.value)}
        type="email"
        placeholder="Enter your email"
        className="mb-5 px-5 py-3 rounded-xl border border-emerald-500 bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
      />
      <input
        value={password}
        onChange={(e) => setpassword(e.target.value)}
        type="password"
        placeholder="Enter password"
        className="mb-5 px-5 py-3 rounded-xl border border-emerald-500 bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
      />
      <button
        type="submit"
        className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-xl transition-all shadow-lg hover:shadow-xl"
      >
        Login
      </button>
    </form>
    <p className="mt-5 text-gray-400 text-sm">
      Don't have an account? <span className="text-emerald-500 hover:underline cursor-pointer">Sign up</span>
    </p>
  </div>
</div>
  )
}

export default Login
