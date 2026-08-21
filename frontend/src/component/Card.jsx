import { useContext } from "react";
import { userDataContext } from "../contextApi/UserContext.jsx"  

function Card({ image }) {
  const { selectedImage, setSelectedImage} = useContext(userDataContext);

  return (
    <div
      onClick={() => setSelectedImage(image)


      }
      className={`w-[120px] h-[160px] sm:w-[150px] sm:h-[220px] lg:w-[200px] lg:h-[300px]
                  bg-blue-600 border-2 border-blue-400 rounded-2xl cursor-pointer transition-all
                  ${selectedImage === image ? "border-4 border-white shadow-2xl shadow-blue-950" : ""}`}
    >
      <img src={image} className="h-full w-full object-cover rounded-2xl" />
    </div>
  );
}

export default Card;