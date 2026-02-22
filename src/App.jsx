import React, { useState } from "react";

const App = () => {
  const [notes, setNotes] = useState([]);
  const [heading, setHeading] = useState("");
  const [details, setDetails] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!heading || !details) return;

    const newNote = {
      id: Date.now(),
      heading,
      details,
    };

    setNotes([newNote, ...notes]);
    setHeading("");
    setDetails("");
  };

  const handleDelete = (id) => {
    const filteredNotes = notes.filter((note) => note.id !== id);
    setNotes(filteredNotes);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800  p-4 overflow-x-hidden">
      
      {/* Main Container */}
      <div className="flex flex-col lg:flex-row 
                justify-between 
                gap-8 
                w-full 
                px-10 lg:px-20">

        {/* LEFT SIDE - FORM */}
        <div className="lg:w-[35%] w-full 
                flex  
                lg:items-center 
                lg:justify-center">
          <form
            onSubmit={submitHandler}
            className="w-full bg-gray-900/80 backdrop-blur-lg shadow-2xl 
                       rounded-2xl p-8 border border-gray-700"
          >
            <h1 className="text-2xl font-bold text-gray-100 text-center mb-6">
              🖤 Create Notes
            </h1>

            <input
              type="text"
              value={heading}
              onChange={(e) => setHeading(e.target.value)}
              placeholder="Enter Notes Heading"
              className="w-full mb-4 px-4 py-3 rounded-lg bg-gray-800 text-gray-200 
                         placeholder-gray-500 outline-none 
                         focus:ring-2 focus:ring-purple-500 
                         transition duration-300"
            />

            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Enter Details"
              className="w-full mb-6 px-4 py-3 rounded-lg bg-gray-800 text-gray-200 
                         placeholder-gray-500 outline-none 
                         focus:ring-2 focus:ring-purple-500 
                         transition duration-300"
            ></textarea>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-purple-600 text-white font-semibold 
                         hover:bg-purple-700 
                         hover:scale-105 active:scale-95 
                         transition duration-300 shadow-lg shadow-purple-900/40"
            >
              Add Notes
            </button>
          </form>
        </div>

        {/* RIGHT SIDE - NOTES */}
        <div className="lg:w-[60%] w-full 
        
                        bg-gray-900/60 backdrop-blur-lg 
                        rounded-2xl p-6 border border-gray-700
                        h-[85vh] overflow-y-auto">

          <h1 className="text-xl font-bold text-gray-100 mb-6">
            📒 Your Notes
          </h1>

          {notes.length === 0 ? (
            <p className="text-white text-center mt-10">
              No notes yet. Start adding ✨
            </p>
          ) : (
            <div className="flex flex-wrap gap-5">
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="w-full sm:w-[48%] lg:w-[30%] 
             bg-gradient-to-br from-gray-100 to-gray-200
             min-h-[300px]
             p-6 rounded-2xl 
             shadow-md hover:shadow-2xl
             hover:-translate-y-2
             transition-all duration-300
             flex flex-col justify-between"
                >
                  {/* Content */}
                  <div className="bg-white/60 backdrop-blur-md 
                  p-4 rounded-xl 
                  shadow-inner border border-gray-200">
    
    <h2 className="text-xl font-semibold text-gray-800 mb-2">
      {note.heading}
    </h2>

    <p className="text-gray-600 text-sm leading-relaxed">
      {note.details}
    </p>
  </div>

                  {/* Delete Button */}
                   <button
    onClick={() => handleDelete(note.id)}
    className="mt-6 py-3 rounded-xl 
               bg-gradient-to-r from-red-500 to-red-600
               text-white font-medium
               hover:from-red-600 hover:to-red-700
               hover:scale-105
               active:scale-95
               transition-all duration-300
               shadow-md hover:shadow-lg"
  >
    Delete
  </button>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default App;