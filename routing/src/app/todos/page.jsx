import { Suspense } from "react"
import Response from "../../../components/Response"
import SlowResponse from "../../../components/SlowResponse"
import SlowResponse2 from "../../../components/SlowResponse2"

const page = async () => {
  return (
    <div className="post-container">
      
      <Suspense fallback={"Loading fast response...."}>
        <Response></Response>
      </Suspense>

      <Suspense fallback={"Loading slow response.."}>
        <SlowResponse></SlowResponse>
      </Suspense>

      <Suspense fallback={"Loading slow response 2.."}>
        <SlowResponse2></SlowResponse2>
      </Suspense>
    </div>
  )
}
 
export default page