
import RightCard from "./RightCard"

const RightContent = (props) => {
    return (
        <div id="rightCard" className=" flex gap-10 overflow-x-auto h-full p-6 w-2/3"   >

            {props.users.map(function (elem,idx) {

            return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag} />
            })}

        </div>
    )
}

export default RightContent
