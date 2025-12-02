import Header from "./header"
import image from "../assets/hero-bg.png"
import ShopCard from "./shopCard"
import Footer from "./Footer"


const Shop = () => {
    return (
        <>
            <Header />
            <section className="relative flex justify-center items-center w-full h-[300px]" style={{
                backgroundImage: `url(${image})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center"
            }}>
                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-15 z-0" />

                {/* Content */}
                <h1 className="text-[40px] font-medium z-10">Shop</h1>
            </section>

            <ShopCard />
            <Footer />
        </>
    )
}

export default Shop