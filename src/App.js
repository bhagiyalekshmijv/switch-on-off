import React, { useState } from 'react';
import Child from './child';

function App() {
  const [ isOn, setIsOn] = useState(false);
  
  const toggleLight = () => {
    setIsOn(!isOn);
};

  return(
      <div style={{ padding: "30px" }}>
            
        <h1>
          {isOn
            ? "The room is bright"
            : "The room is dark"}
        </h1>

        <Child
          isOn = {isOn}
          toggleLight = {toggleLight}
        />
        
    </div>
    );
}

export default App;