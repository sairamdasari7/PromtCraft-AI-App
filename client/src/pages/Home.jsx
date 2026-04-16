export default function Home({ setPage }) {
  return (
    <div style={{textAlign:'center',marginTop:'100px'}}>
      <h1>Transform Ideas into Visual Art</h1>
      <button onClick={()=>setPage('dashboard')}>Get Started</button>
    </div>
  );
}
