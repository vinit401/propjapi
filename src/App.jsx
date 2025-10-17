import React, { useState } from "react";
import Navbar from "./Component/Navbar";
import Sidebar from "./Component/Sidebar";
import Post from "./Component/Post";
import Rightbar from "./Component/Rightbar";
import { data,data2 } from "./Component/Data";




const App = () => {
  const [bgColor, setbgColor] = useState("#232D3f");
  const [color, setcolor] = useState("white");
  const [toggle, setToggle] = useState(true);

  const toggleButton = () => {
    setToggle(!toggle);
    if(toggle){
      setbgColor("rgb(255, 255, 255)");
      setcolor("black");
      document.querySelector("body").style.backgroundColor = "#cbc5c5";
    }else{
      setbgColor("#232D3f");
      setcolor("white");
      document.querySelector("body").style.backgroundColor = "black";
    }
  }
  return (
    <>
      <Navbar bgColor={bgColor} color={color} toggleButton={toggleButton} toggle={toggle} />
      <div className="container">
      <div className="side_bar">
        <Sidebar bgColor={bgColor} color={color} />
      </div>

      <div className="post_section">
        {data.map((d)=>
                <Post  key={d.id} data={d} bgColor={bgColor} color={color}/>

        )}

      </div>

      <div className="right_bar">
        {data2.map((d)=>(
                  <Rightbar key={d.id} data={d} bgColor={bgColor} color={color}/>

        ))}
        </div>
        
      </div>
    </>
  );
};

export default App;
