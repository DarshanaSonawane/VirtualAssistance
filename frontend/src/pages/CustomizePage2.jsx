import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { userDataContext } from '../contextApi/UserContext.jsx'
import axios from 'axios'

function CustomizePage2() {
  const [name, setName] = useState('')
  const navigate = useNavigate()


  const { serverUrl, backendImage, selectedImage, setUserData } = useContext(userDataContext)

  const handleSubmit = async () => {
    if (!name.trim()) {
      alert('Please enter assistant name')
      return
    }

    try {
      const formData = new FormData()
      formData.append('assistantName', name)

     
      if (backendImage) {
        formData.append('assistantImage', backendImage)
      } else if (selectedImage) {
       
        formData.append('imageUrl', selectedImage)
      }

      const result = await axios.post(`${serverUrl}/api/user/update`, formData, {
        withCredentials: true,
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      setUserData(result.data)
      console.log(result)
      navigate('/')  
    } catch (error) {
      console.log(error)
      alert('Something went wrong, please try again')
    }
  }


  return (
    <div className='flex flex-col justify-center items-center w-full min-h-[100vh] bg-gradient-to-t from-black to-blue-600 px-4 py-8'>
      <h1 className='text-white mb-[40px] text-[20px] text-center'>
        Enter your name <span className='text-blue-500'>Assistant Name</span>
      </h1>

      <input
        type='text'
        name='name'
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder='e.g. Shifra'
        className='w-[400px] h-[40px] outline-none border-2 rounded-2xl border-white
        text-white placeholder-gray-600 px-[20px] py-[10px] text-[18px]
        bg-transparent'
      />

      <button
        onClick={handleSubmit}
        className='mt-[30px] px-[30px] py-[10px] bg-white text-blue-700 rounded-2xl
        font-semibold hover:bg-blue-100 active:scale-95 transition-all'
      >
        Final Create Your Assistant
      </button>
    </div>
  )
}

export default CustomizePage2