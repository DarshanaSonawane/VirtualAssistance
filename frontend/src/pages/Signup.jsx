import { useState, useContext } from 'react'
import axios from 'axios'
import bg from '../assets/bg.png'
import { useNavigate } from 'react-router-dom'
import { userDataContext } from "../contextApi/UserContext.jsx"  
function Signup() {
  const { serverUrl, setUserData } = useContext(userDataContext);   
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()   
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/register`,   
        formData,    
                        
        { withCredentials: true }           
      )
   setUserData(result.data)   
      navigate('/customize')
    } catch (error) {
     setUserData(null);
     console.log(error)
    }
  }

  return (
    <div
      className="w-full h-[100vh] bg-cover flex justify-center items-center"
      style={{ background: `url(${bg})` }}
    >
      <form
        onSubmit={handleSubmit}
        className="w-[90%] h-[600px] max-w-[600px] bg-[#000006]/80 
        backdrop-blur-sm shadow-lg shadow-black flex flex-col items-center px-[20px] justify-center gap-[20px]"
      >
        <h1 className='text-white text-[30px] font-semibold'>
          Register to <span className='text-blue-400'>Virtual Assistant</span>
        </h1>

        <input
          type='text'
          name='name'
          placeholder='enter your name'
          value={formData.name}
          onChange={handleChange}
          className='w-full h-[60px] outline-none border-2 border-white
          text-white placeholder-gray-600 px-[20px] py-[10px] text-[18px]
          bg-transparent'
        />

        <input
          type='email'
          name='email'
          placeholder='enter your email'
          value={formData.email}
          onChange={handleChange}
          className='w-full h-[60px] outline-none border-2 border-white
          text-white placeholder-gray-600 px-[20px] py-[10px] text-[18px]
          bg-transparent'
        />

        <input
          type='password'
          name='password'
          placeholder='enter your password'
          value={formData.password}
          onChange={handleChange}
          className='w-full h-[60px] outline-none border-2 border-white
          text-white placeholder-gray-600 px-[20px] py-[10px] text-[18px]
          bg-transparent'
        />

        <button
          type='submit'
          className='w-full h-[50px] bg-blue-500 text-white rounded-md font-semibold hover:bg-blue-600'
        >
          Sign Up
        </button>

        <p className='text-white cursor-pointer' onClick={() => navigate("/signin")}>
          Already have an Account ? <span className='text-blue-500'>SignIn</span>
        </p>
      </form>
    </div>
  )
}

export default Signup
