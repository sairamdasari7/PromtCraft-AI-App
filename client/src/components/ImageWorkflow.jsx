import axios from "axios";

export default function ImageWorkflow(){
  const analyze=async()=>{
    const res=await axios.post("http://localhost:5000/api/image/analyze");
    alert(res.data.analysis);
  };

  return (
    <div>
      <h3>Image Analysis</h3>
      <input type="file"/>
      <button onClick={analyze}>Analyze</button>
    </div>
  );
}
