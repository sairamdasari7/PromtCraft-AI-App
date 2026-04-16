import { useState } from "react";
import axios from "axios";

export default function TextWorkflow(){
  const [input,setInput]=useState("");
  const [enhanced,setEnhanced]=useState("");
  const [images,setImages]=useState([]);

  const enhance=async()=>{
    const res=await axios.post("http://localhost:5000/api/text/enhance",{prompt:input});
    setEnhanced(res.data.enhanced);
  };

  const generate=async()=>{
    const res=await axios.post("http://localhost:5000/api/image/generate",{prompt:enhanced});
    setImages(res.data.images);
    localStorage.setItem("history", enhanced);
  };

  return (
    <div>
      <textarea onChange={e=>setInput(e.target.value)} />
      <button onClick={enhance}>Enhance</button>
      <p>{enhanced}</p>
      <button onClick={generate}>Generate</button>
      {images.map((img,i)=><img key={i} src={img.url} width="200"/>)}
    </div>
  );
}
