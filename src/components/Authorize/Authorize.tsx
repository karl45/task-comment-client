import axios from "axios";
import { useState } from "react";

function Authorize({ onSetToken }: { onSetToken: (t: string) => void }) {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLogin(e.target.value);
  };

  const handlePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const authorize = async () => {
    const body = {
      login: login,
      password: password,
    };
    const getToken = await axios.post("http://localhost:3000/authors", body);
    onSetToken(getToken.data.access_token);

    setIsLoggedIn(true);
  };

  return (
    <>
      <input
        type="text"
        name="login"
        placeholder="login"
        onChange={handleLogin}
        id=""
      />
      <input
        type="text"
        name="password"
        placeholder="password"
        onChange={handlePassword}
        id=""
      />
      <button onClick={authorize}>Authorize</button>

      {isLoggedIn ? <h1>Succesfully logged in</h1> : <h1>Unathorized</h1>}
    </>
  );
}

export default Authorize;
