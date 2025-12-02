import BrowseRange from "./BrowseRange"
import Card from "./card"
import Footer from "./Footer"
import Header from "./header"
import Hero from "./heroSection"
import RoomInspiration from "./RoomInspiration"

const HomePage = () => {
    return (
        <>
         <Header/>
         <Hero/>
         <BrowseRange/>
         <Card/>
         <RoomInspiration/>
         <Footer/>
        </>
    )
}

export default HomePage