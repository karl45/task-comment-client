import { useState } from "react";
import "./App.css";
import Authorize from "./components/Authorize/Authorize";
import Task from "./components/Tasks/Task";

function App() {
  const [token, setToken] = useState<string | null>();
  console.log(token);
  return (
    <>
      <div>
        <Authorize key={'author1'} onSetToken={setToken}></Authorize>
        <Task key={'task1'} token={token}></Task>
      </div>
    </>
  );
}

export default App;
