export default  async function LoadingPage() {
  await new Promise((resolve) => {
        return setTimeout(resolve, 3000);
    });
 
  
  return (
    <div>
      <h1>Loadding...</h1>
    </div>
  );
}