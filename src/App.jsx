import { useState, useEffect } from "react";

export default function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchRandomQuote = async () => {
    setLoading(true); 
    try {
      const res = await fetch("https://dummyjson.com/quotes/random");
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      
      setQuote(data.quote);
      setAuthor(data.author);

    } catch (error) {
      console.error("Error fetching quote:", error);
      setQuote("Could not fetch a quote. Please try again later.");
      setAuthor("System");
    } finally {
      setLoading(false); 
    }
  };

  useEffect(() => {
    fetchRandomQuote();
  }, []); 

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}>

      <div className="flex justify-end p-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 font-semibold rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors duration-300 shadow-md"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <div className="flex flex-col justify-center items-center h-[80vh] px-4">
        
        <div 
          className={`max-w-xl w-full rounded-2xl shadow-lg p-8 text-center transition-all duration-300 ${
            darkMode ? 'bg-gray-800' : 'bg-white'
          }`}
        >
          {loading ? (
            <p className="text-lg text-gray-500">Loading...</p>
          ) : (
            <>
              <p className="text-2xl font-medium italic mb-4">
                "{quote}"
              </p>
              
              <p className={`mb-8 text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                - {author}
              </p>
              
              <div className="flex gap-4 justify-center">
                <button
                  onClick={fetchRandomQuote}
                  className="px-5 py-2 font-semibold rounded-lg bg-green-500 text-white hover:bg-green-600 transition-colors duration-300"
                >
                  New Quote
                </button>
                <a
                  href={`https://twitter.com/intent/tweet?text="${quote}" - ${author}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 font-semibold rounded-lg bg-sky-500 text-white hover:bg-sky-600 transition-colors duration-300"
                >
                  Tweet
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
