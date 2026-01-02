import React from 'react'

const SlowResponse = async () => {
  const slowResponse = await fetch("https://procodrr.vercel.app/?sleep=5000")
  const data2 = await slowResponse.json();
  console.log(data2);
  return (
    <>
      <h1>Slow response 1 = </h1>
      {JSON.stringify(data2)}
    </>
  )
}

export default SlowResponse