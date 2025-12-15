import { useRouteError } from "react-router-dom";

const Error = ()=>{
  return(
    <div>
      <h1>{useRouteError().status}</h1>
      <h2>{useRouteError().statusText}</h2>
      <h3>Oops! We are sorry, an unexpected error has occurred.</h3>
    </div>
  )
}
export default Error;