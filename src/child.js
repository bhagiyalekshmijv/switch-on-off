import React from 'react';

function Child(props){
    return( 
        <button onClick={props.toggleLight}>
             
            {props.isOn
            ? "Turn OFF"
            : "Turn ON"}
        
        </button>
    );
}
export default Child;