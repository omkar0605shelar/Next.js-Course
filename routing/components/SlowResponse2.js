import React from 'react'

const SlowResponse2 = async () => {
  const slowResponse2 = await fetch("https://procodrr.vercel.app/?sleep=3000")
  const data2 = await slowResponse2.json();
  console.log(data2);
  return (
    <>
      <h1>Slow response 2 = </h1>
      {JSON.stringify(data2)}
    </>
  )
}

export default SlowResponse2