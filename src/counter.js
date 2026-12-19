import React,{useEffect,useState} from 'react';

function Counter()
{
    const [dark,setDark]=useState(false);
   
    
    return(
        <div style={{
            backgroundColor:dark?'black':'white',
            color:dark?'white':'black',
            height:'100vh',
            textAlign:'center',
            padding:'20px',

        }}>
            <h1>Dark and Light Mode</h1>
            <h2>Welcome to React</h2>
            <button onClick={()=>setDark(!dark)}>Toggle</button>
                   
        </div>
       
    )
};
export default Counter;