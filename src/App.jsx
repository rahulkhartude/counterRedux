import { useState } from 'react'
import './App.css'
import Home from './componets/home.jsx';
import store from './redux/mystore.js'
import { Provider, useDispatch, useSelector } from "react-redux";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Provider store={store}>
       <Home></Home>
    </Provider>
    </>
  )
}

export default App
