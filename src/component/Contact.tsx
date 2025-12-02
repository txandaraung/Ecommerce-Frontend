import image from "../assets/hero-bg.png"
import Footer from "./Footer"
import Header from "./header"

const Contact =  () => {
    return(
        <>
        <Header/>
          <section className="relative flex justify-center items-center w-full h-[300px]" style={{
                backgroundImage: `url(${image})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center"
            }}>
                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-15 z-0" />

                {/* Content */}
                <h1 className="text-[40px] font-medium z-10">Contact</h1>
            </section>
            <Footer/>
        </>
    )
}

export default Contact