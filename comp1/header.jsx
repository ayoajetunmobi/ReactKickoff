import dunno from "/comp1/dunno.jpg"
import egungun from "/comp1/egungun.jpg"
import logo from   "../claudeApp/AWS.png"

export function Nav (){
        return( 
            <nav id="ball" className="nav">
                <a href =""> home </a> 
                <a href =""> about </a>
                <a href =""> contact </a>
            </nav>  
        )
}

export function Image (){
        return( 
            <div>
                <img width ="40px" src ={dunno} />
               <img width ="40px" src = {egungun} />
            </div>
            
        )
}


export function TravelHd(){
    return(
        <header className="header">
            <p>Travel APP</p>
        </header>
    )
}

export function IndexHeader(){
    return(
        <header className="claudeHeader">
            <img src={logo} alt="my apll logo" />
        </header>
    )
}