import {configureStore} from '@reduxjs/toolkit';
import sliceCounter from './sliceCounter.js'

const store = configureStore({
    reducer: sliceCounter
})
export default store