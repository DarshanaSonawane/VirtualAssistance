import { useContext, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { RiImageAddLine } from 'react-icons/ri'
import Card from '../component/Card'
import { userDataContext } from "../contextApi/UserContext.jsx"
import image1 from '../assets/image1.jpg'
import image2 from '../assets/image2.jpg'
import image3 from '../assets/image3.jpg'
import image4 from '../assets/image4.jpg'
import image5 from '../assets/image5.jpg'
import image6 from '../assets/image6.jpg'
import image7 from '../assets/image7.jpg'

const presetImages = [image1, image2, image3, image4, image5, image6, image7]

function Customize() {
  const fileInputRef = useRef(null)
  const [customImage, setCustomImage] = useState(null)
  const navigate = useNavigate()

  const { setFrontendImage, setBackendImage, selectedImage, setSelectedImage } =
    useContext(userDataContext)

  const handleUploadClick = () => {
    fileInputRef.current.click()
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const imageUrl = URL.createObjectURL(file)
      setCustomImage(imageUrl)
      setFrontendImage(imageUrl)
      setBackendImage(file)
      setSelectedImage("input")
    }
  }

  return (
    <div className='flex justify-center items-center w-full min-h-[100vh] bg-gradient-to-t from-black to-blue-600 px-4 py-8'>
      <div className='w-full max-w-[900px] flex justify-center items-center gap-4 sm:gap-6 md:gap-8 flex-wrap'>

        {presetImages.map((img, index) => (
          <Card key={index} image={img} />
        ))}

        {customImage && <Card image={customImage} />}

        <input
          type='file'
          accept='image/*'
          ref={fileInputRef}
          onChange={handleFileChange}
          className='hidden'
        />

        <div
          onClick={handleUploadClick}
          className={`w-[120px] h-[160px] sm:w-[150px] sm:h-[220px] lg:w-[200px] lg:h-[300px]
                     bg-blue-600 border-2 border-blue-400 flex items-center justify-center
                     rounded-2xl cursor-pointer hover:bg-blue-500 active:scale-95 transition-all
                     ${selectedImage === "input" ? "border-4 border-white shadow-2xl shadow-blue-950" : ""}`}
        >
          <RiImageAddLine className='text-white w-[25px] h-[25px] sm:w-[30px] sm:h-[30px]' />
        </div>

        {selectedImage && (
          <button
            onClick={() => navigate("/customize2")}
            className='mt-4 px-6 py-2 bg-white text-blue-700 rounded-xl font-medium hover:bg-blue-100 transition-all'
          >
            Next
          </button>
        )}

      </div>
    </div>
  )
}

export default Customize