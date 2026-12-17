

const RightCardContent = (props) => {
  return (
    <div className=' absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between' >
                <h2 className ='bg-white rounded-full h-13 w-13 flex items-center justify-center text-2xl font-semibold' >{props.id+1}</h2>
                <div>
                    <p className='text-lg leading-normal text-white ' >Lorem ipsum dolor sit, amet consectetur adipisicing elit. Veniam quia doloribus natus!
                    </p>
                    <div className='flex justify-between items-center mt-6' >
                        <button className='bg-blue-600 text-white font-medium px-7 py-3 rounded-full shrink-0' >{props.tag}</button>
                        <button className=' text-lg bg-blue-600 text-white font-semibold px-4 py-3 rounded-full '><i className="ri-arrow-right-line"></i></button>
                    </div>


                </div>

            </div>
  )
}

export default RightCardContent
