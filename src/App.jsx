import { useEffect, useState } from 'react'

function App() {
  const[city , setCity] = useState("Dhaka");
  const [weather, setWeather] = useState(()=>{
      const save = localStorage.getItem('weather');
      return save?JSON.parse(save):null;
  })
  console.log(weather)
  const handleCity = (e)=>{
    setCity(e.target.value)
  }

const baseUrl = "https://api.openweathermap.org/data/2.5/weather" 
const API_KEY = import.meta.env.VITE_API_KEY;
const regionName = new Intl.DisplayNames(["en"] , {type:"region"})

useEffect(()=>{
   localStorage.setItem('weather' , JSON.stringify(weather))
},[weather])
const getWeather =async ()=>{
   try {
     if(!city.trim()) return;
    
     const response = await fetch(`${baseUrl}?q=${city}&appid=${API_KEY}&units=metric`);
     const data = await response.json()
     setWeather(data)
   
     

   } catch (error) {
     console.log(error)
   }
}
  return (
    <>
    <div className="min-h-screen bg-linear-to-br from-blue-500 via-sky-400 to-cyan-300 flex items-center justify-center p-6">

  <div className="w-full max-w-md bg-white/20 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-white/30">

    {/* Heading */}
    <h1 className="text-3xl font-bold text-white text-center mb-6">
      Weather App
    </h1>

    {/* Search */}
    <div className="flex gap-2 mb-6">
      <input
        onChange={handleCity}
        onKeyDown={(e)=>{
          if(e.key === "Enter"){
            getWeather
          }
        }}
        type="text"
        placeholder="Search city..."
        className="flex-1 px-4 py-3 rounded-xl bg-white/80 outline-none"
      />

      <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-xl" onClick={getWeather}>
        Search
      </button>
    </div>

    {/* Weather Card */}

    <div className="bg-white/25 rounded-2xl p-6 text-center">

      <h2 className="text-3xl font-bold text-white">
        {weather?.name}
      </h2>

      <p className="text-white/80 mb-4">
        {regionName.of(weather.sys.country)}
      </p>

      <div className="text-7xl mb-2">
        ☀️
      </div>

      <h1 className="text-6xl font-bold text-white">
        {weather?.main?.temp}°C
      </h1>

      <p className="text-xl text-white mt-2">
        {weather?.weather[0]?.description}
      </p>

    </div>

    {/* Weather Details */}

    <div className="grid grid-cols-2 gap-4 mt-6">

      <div className="bg-white/20 rounded-xl p-4 text-center">
        <p className="text-3xl">💧</p>
        <h3 className="text-white font-semibold mt-2">
          {weather?.main?.humidity}
        </h3>
        <p className="text-white">
          72%
        </p>
      </div>

      <div className="bg-white/20 rounded-xl p-4 text-center">
        <p className="text-3xl">🌬️</p>
        <h3 className="text-white font-semibold mt-2">
          Wind
        </h3>
        <p className="text-white">
          {weather?.wind?.speed} km/h
        </p>
      </div>

      <div className="bg-white/20 rounded-xl p-4 text-center">
        <p className="text-3xl">🌡️</p>
        <h3 className="text-white font-semibold mt-2">
          Feels Like
        </h3>
        <p className="text-white">
            {weather?.main?.temp}°C°C
        </p>
      </div>

      <div className="bg-white/20 rounded-xl p-4 text-center">
        <p className="text-3xl">☁️</p>
        <h3 className="text-white font-semibold mt-2">
         clouds
        </h3>
        <p className="text-white">
          {weather?.clouds?.all}%
        </p>
      </div>

    </div>

    {/* Footer */}

    <p className="text-center text-white/80 mt-6 text-sm">
      Last Updated: {new Date(weather?.dt * 1000).toLocaleString()}
    </p>

  </div>

</div>
    </>
  )
}

export default App
