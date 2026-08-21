import { useContext, useEffect } from "react"
import { userDataContext } from "../contextApi/UserContext"
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Home() {

  const { userData, setUserData, serverUrl } = useContext(userDataContext);
  const navigate = useNavigate();

  const handlelogout = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true
      })
      setUserData(null);
      navigate("/signin");
    } catch (error) {
      setUserData(null);
      console.log(error);
      navigate("/signin");
    }
  }

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  }

  const handleCommand = (data) => {
    const { type, userInput } = data;

    switch (type) {
      case 'google-search':
        window.open(`https://www.google.com/search?q=${encodeURIComponent(userInput)}`, '_blank');
        break;

      case 'youtube-search':
        window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(userInput)}`, '_blank');
        break;

      case 'youtube-play':
        window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(userInput)}`, '_blank');
        break;

      case 'instagram-open':
        window.open(`https://www.instagram.com/`, '_blank');
        break;

      case 'facebook-open':
        window.open(`https://www.facebook.com/`, '_blank');
        break;

      case 'calculator-open':
        window.open(`https://www.google.com/search?q=calculator`, '_blank');
        break;

      case 'weather-show':
        window.open(`https://www.google.com/search?q=weather`, '_blank');
        break;

      case 'general':
      default:
        // koi extra action nahi, sirf speak() se jawab bol diya jayega
        break;
    }
  }

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.log("Speech Recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = 'en-US';

    recognition.onerror = (e) => {
      console.log("Speech recognition error:", e.error);
    };

    recognition.onstart = () => {
      console.log("Recognition started, listening...");
    };

    recognition.onresult = async (e) => {
      const transcript = e.results[e.results.length - 1][0].transcript.trim();
      console.log(transcript);

      if (transcript.toLowerCase().includes(userData?.assistantName?.toLowerCase())) {
        console.log("Wake word detected:", transcript);

        try {
          const result = await axios.post(`${serverUrl}/api/ask`, {
            prompt: transcript,
            assistantName: userData?.assistantName,
            userName: userData?.name
          }, { withCredentials: true });

          const data = result.data;
          speak(data.response);
          handleCommand(data);
        } catch (error) {
          console.log("Gemini call failed:", error);
        }
      }
    };

    recognition.start();

    return () => {
      recognition.stop();
    };
  }, [])

  return (
    <div className="w-full min-h-screen bg-gradient-to-t from-black to-[#02023d] flex flex-col justify-center items-center gap-6 px-4 py-10">

      <div className="w-[260px] h-[340px] sm:w-[300px] sm:h-[400px] rounded-3xl overflow-hidden shadow-2xl shadow-blue-950 border border-blue-400/30">
        <img
          src={userData?.assistantImage}
          alt="assistant"
          className="w-full h-full object-cover"
        />
      </div>

      <h1 className="text-white text-[20px] sm:text-[22px] font-semibold tracking-wide">
        I'm {userData?.assistantName}
      </h1>

      <div className="flex gap-4 mt-2">
        <button
          className="min-w-[150px] h-[50px] text-black font-semibold bg-white rounded-full text-[16px] hover:bg-blue-100 active:scale-95 transition-all"
          onClick={() => navigate("/customize")}
        >
          Customize Assistant
        </button>

        <button
          className="min-w-[120px] h-[50px] text-white font-semibold bg-transparent border-2 border-white rounded-full text-[16px] hover:bg-white/10 active:scale-95 transition-all"
          onClick={handlelogout}
        >
          Logout
        </button>
      </div>

    </div>
  )
}

export default Home