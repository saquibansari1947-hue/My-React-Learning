// //import logo from './logo.svg';
// import './App.css';
// import MyComponent from './components/functional-components';
// import {ClassComp, Class2Comp, Class3Comp} from './components/class-component';
// import Click from './components/click';
// import Counter from './components/Counter';
// import PureComp from './components/PureComp';
// import ParentComp from './components/ParentComp';
// import ClassProps from './ClassProps';
// import Functionprops from './FunctionComp';

// function App() {
//   return (
//     <div>
//       <h2>Hello, Saquib Ansari</h2>
//       <h2>This video is about component</h2>
//       <MyComponent />
//       <ClassComp />
//       <Click />
//       <Counter />
//       <ParentComp />
//       <ClassProps name="Saquib" place="Aurangabad">
//         <p>This is child component</p>
//       </ClassProps>
//       <ClassProps name="Rehan" place="Pune">
//         <button>Click Me!</button>
//       </ClassProps>
//       <ClassProps name="Shubham" place="Nagar" />
//       <ClassProps name="Atiq" place="Aligarh" />
//       <Functionprops name="Rehan" place=", Delhi" />
//     </div>
//   );
// }

// export default App;

import React from "react";
import "./App.css" 
import NewComp from "./States/NewComp";

class App extends React.Component {
  styles = {
    fontStyle: "bold",
    color: "teal"
  }
  render() {
    return (
      <div className="App">
        <h1 style={this.styles}> Welcome </h1>
        <NewComp />
      </div>
    );
  }
}

export default App;