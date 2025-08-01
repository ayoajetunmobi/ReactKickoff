import {createRoot} from "react-dom/client" 
import {Footer} from "./comp1/footer"
import {App} from "./travelApp/travelapp"
import {Image} from "./comp1/header"
import {TravelHd , IndexHeader} from "./comp1/header"
import {Form,PianoPads, Sidejobs} from "./claudeApp/index"
import datas from "./travelApp/data"
import { Hookeg } from "./reactHooks/hooks"
import { Provider } from "react-redux"
import { store } from "./reactHooks/Rstore"
import { Mygame, Huggman} from "./tenziesapp/mainfile"


const root = createRoot(document.getElementById('root'));
const travel = createRoot(document.getElementById('travel'));
const cluadecheff = createRoot(document.getElementById("cluadecheff"));
const buttons = createRoot(document.getElementById("buttonss"));
const tenzie = createRoot(document.getElementById("tenzie"));

tenzie.render(
    <>
        <Mygame />
        <Huggman />
    </>
    
)


buttons.render(
    // connecting Redux to our app with provider and store data
    <Provider store={store}>
        <PianoPads />
        <Hookeg />

    </Provider>
)

cluadecheff.render(
    <>
        <IndexHeader  />
        <Form />
    </>
)




const dataEntry= datas.map((e)=>{
    return(
        <App key={e.location}
            location={e.location}
            link={e.link}
            topic={e.topic}
            describe={e.describe}
            date={e.date}
            address={e.address}
            img={e.img}
            // or pass the entire object as data={datas}

        /> 
    )
})

travel.render(
    <div className="travelcon">
        <TravelHd />
        {dataEntry}
    </div>
      
)



root.render(
    <> 
        {/* <Try.nav /> */}
        <h1>hello world</h1>
        <Image />
        <Footer />
    </>
)
