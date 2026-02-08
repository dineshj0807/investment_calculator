import Header from "./components/Header.jsx"
import Results from "./components/Results.jsx";
import UserInput from "./components/UserInput.jsx";
import { useState } from "react";

function App() {
  const [userInputvalue, setUserInputvalue] = useState({
    initialInvestment : 1000,
    annualInvestment : 500,
    expectedReturn : 10,
    duration: 5
  });

  function handleOnChange(userInputIdentifier, newValue){
    setUserInputvalue((prevInput) => {
      return {
        ...prevInput,
        [userInputIdentifier]: +newValue
      };
    });
  }

  const validInput = userInputvalue.duration > 0;
  return (
    <>
      <Header />
      <UserInput userInputvalue={userInputvalue} onChange={handleOnChange} />
      {!validInput && <p className="center">Please enter valid duration greater than 0</p>}
      {validInput && <Results userInputvalue={userInputvalue}/>}
    </>
  );
}

export default App
