export function App(data){
    return(
       <>
         <div className="housecon">
            <img src={data.img} alt={data.location} />
            <div className="details">
                <h5 className="locate">{data.location} <span>{data.link}</span></h5> 
                <h4>{data.topic}</h4>
                <h6 className="date">{data.date}</h6>
                <h5 className="describe"> 
                    {data.describe}
                </h5>
                <h6 className="address">{data.address}</h6>
            </div>
         </div>
       </>
    )
}