import React, {useContext} from "react";
import { Link, useNavigate } from 'react-router-dom';


export default function Menu() {
  const navigate = useNavigate();
  const goback = () => {
      navigate(-1)
  }
  // const  contextdata = useContext(UserContext);
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <img  onClick={goback} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQTteUSndiUCk-jRlMlCSzZDRc4jgiiM0omjahOV3vzasmoJZYN52Kg0aOsuU_x_qZz3Y&usqp=CAU"  height={'50px'} alt="back" />
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/todo">
                  Todo App
                </Link>
              </li>
              <li className="nav-item">
              <Link className="nav-link" to="/stopwatch">Stopwatch</Link>
              </li>
              <li className="nav-item">
              <Link className="nav-link" to="/time">Time</Link>
              </li>
              <li className="nav-item">
              <Link className="nav-link" to="/pokemon">Pokemon</Link>
              </li>
              <li className="nav-item">
              <Link className="nav-link" to="/form">Form</Link>
              </li>
              <li className="nav-item">
              <Link className="nav-link" to="/counter">Counter</Link>
              </li>
              <li className="nav-item">
              <Link className="nav-link" to="/search">Search</Link>
              </li>
              <li className="nav-item">
              <Link className="nav-link" to="/weather">Weather</Link>
              </li>
              <li>
                <Link className="nav-link" to="/practice">Practice</Link>
              </li>
            </ul>
            {/* <form className="d-flex" role="search">
        <input
          className="form-control me-2"
          type="search"
          placeholder="Search"
          aria-label="Search"
        />
        <button className="btn btn-outline-success" type="submit">
          Search
        </button>
      </form> */}
          </div>
        </div>
      </nav>
    </div>
  );
}
