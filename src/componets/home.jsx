import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { increment,decrement } from '../redux/sliceCounter';

const Home = () => {
    const dispatch = useDispatch();
    const count = useSelector((state) => state.count);
  return (
    <div>
      <h1>Redux Example</h1>
        <h2>Count: {count}</h2>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
    </div>
  )
}
export default Home
