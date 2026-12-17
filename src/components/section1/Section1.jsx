import Navbar from "./Navbar"
import Page1Context from "./page1context"

const Section1 = (props) => {
  return (
    <div className="h-screen w-full" >
      <Navbar />
      <Page1Context users={props.users} />

    </div>
  )
}

export default Section1
