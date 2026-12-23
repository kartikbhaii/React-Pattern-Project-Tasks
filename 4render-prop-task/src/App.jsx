import Toggle from "./Toggle";

function App() {
  return (
    <div className="bg-gray-800 h-screen p-10 text-white">
      <Toggle
        render={(isOpen, handleToggle) => (
          <div className=" border border-blue-800 p-4">
          <button className="bg-blue-600 hover:bg-blue-800 text-white rounded-lg p-2 cursor-pointer"
          onClick={handleToggle}>
            {isOpen ? "Close" : "Open"}
          </button>

          {isOpen && <p>Congrats, you made this toggle thing using render-props pattern</p>}
        </div>
        )}
      />
    </div>
  );
}

export default App;
