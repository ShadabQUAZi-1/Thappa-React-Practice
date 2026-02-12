// import logo from './logo.svg';
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Starting from "./components/Starting";
import Time from "./components/Time";
// import { add } from "./components/Starting";
import Form from "./components/Form";
import Todo from "./components/Todo";
import Counter from "./components/Counter";
// import Clock from "react-live-clock";
import Stopwatch from "./components/Stopwatch";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import Pokemon from "./components/Pokemon";
import Menu from "./components/Menu";
import About from "./components/About";
import NoPage from "./components/NoPage";
import Weather from "./components/Weather";
import { createContext, useState } from "react";
import Practice from "./components/Practice";
import { Themecontext } from "./Thecontext";
// const UserContext = createContext();
export const globalvalue = createContext();
function App() {
  const [contextdata, setcontextdata] = useState("context data value");
  const [theme, settheme] = useState("blue");
  const [laptop, setlaptop] = useState("HP")

  const contextobject = {
    contextdata,
    theme,
    settheme,
  };
  return (
    <globalvalue.Provider value={{contextobject, settheme , laptop}}>
      <BrowserRouter>
        <>
          {/* <UserContext.Provider value = {contextdata}> */}
          <Menu />
          <Starting />
          {/* </UserContext.Provider> */}
          <div>
            {/* <p> {add(20, 20)} </p> */}
              <Themecontext.Provider value={theme}>
            <Routes>
              {/* <Route  path="/" element={<Starting/>} > </Route> */}
              <Route exact path="form" element={<Form />}></Route>
              <Route exact path="/todo" element={<Todo />}></Route>
              <Route exact path="/counter" element={<Counter />}></Route>
              <Route exact path="/pokemon" element={<Pokemon />}></Route>
              <Route exact path="/stopwatch" element={<Stopwatch />}></Route>
              <Route exact path="/time" element={<Time />}></Route>
              <Route exact path="/search" element={<About />}></Route>
              <Route exact path="/weather" element={<Weather />}></Route>
              <Route exact path="/practice" element={<Practice />}></Route>
              {/* <Route path="*" element={<NoPage />} ></Route> */}
              {/* <Route path="*" element={<NoPage />} ></Route> */}
              <Route path="*" element={<Navigate to="/" />}></Route>
            </Routes>
              </Themecontext.Provider>

            {/* <Starting /> */}
            {/* <Time /> */}
            {/* <Todo /> */}

            {/* <Clock format={"HH:mm:ss"} ticking={true} timezone={"US/Pacific"} /> */}

            {/* <button type="button" class="btn btn-primary">
          Primary
        </button> */}
          </div>
        </>
      </BrowserRouter>
    </globalvalue.Provider>
  );
}

export default App;
