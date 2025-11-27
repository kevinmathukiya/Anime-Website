import { combineReducers } from 'redux';
// import darkLightReducer from '@/app/Slice/darkLightTheme/reducer';
import darkLightReducer from '@/app/Slice/darkLightTheme/reducer';


// Combine all reducers
const rootReducer = combineReducers({
    darkLight: darkLightReducer,
    // Add other reducers here as your app grows
});


export default rootReducer;