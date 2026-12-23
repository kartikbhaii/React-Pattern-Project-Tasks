
import { useState } from "react"    

const Toggle = ({render}) => {

    const [isOpen, setIsOpen] = useState(false)
    function handleToggle(){
        setIsOpen((prev)=> !prev)
    }

  return render(isOpen, handleToggle)
}

export default Toggle










// import { useState } from "react";

// const Toggle = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   function handleClick(){
//     setIsOpen((prev) => !prev)
//   }

//   return (
//     <div className=" border border-green-800 p-4">
//       <button 
//       className="bg-blue-600 hover:bg-blue-800 text-white rounded-lg p-2 cursor-pointer"
//       onClick={handleClick}
//       >
//         Toggle:
//       </button>

//       {isOpen && <h1 className="text-white">Hello there, this is hidden message - You finally decoded and completed this task.</h1>}


//     </div>
//   );
// };

// export default Toggle;


