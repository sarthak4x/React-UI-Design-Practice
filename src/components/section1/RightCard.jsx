import RightCardContent from "./RightCardContent"

const RightCard = (props) => {
    return (
        <div className="h-full w-80 flex-nowrap overflow-x-auto shrink-0 relative rounded-4xl" >

            <img className="h-full w-full object-cover" src={props.img} alt="" />

            <RightCardContent id={props.id} tag={props.tag} />

        </div>
    )
}

export default RightCard
