import { useNavigate } from "react-router-dom";
import hero from "../assets/hero-bg.png"

const Hero = () => {
    const navigate = useNavigate();
    return (
        <>
            <section
                className="h-[89vh] w-full relative"
                style={{
                    backgroundImage: `url(${hero})`,
                    backgroundPosition: "center",
                    backgroundRepeat: "none",
                    backgroundSize: "cover",
                }}
            >
                <div className="absolute top-[130px] right-[50px] bg-[rgb(255,243,227)] w-[580px] h-[350px] py-8 px-8">
                    <p className="font-semibold text-[16px] spacing-[3px] text-[rgb(51,51,51)]">Just In</p>
                    <div>
                        <h1 className="w-[400px] text-[52px] text-[rgb(184,142,47)] font-bold leading-[1.1] mt-2">
                            Shop from Top Vendors
                        </h1>
                    </div>
                    <p className="w-[480px] text-[15px] text-[rgb(51,51,51)] font-medium mt-5">
                        Explore trending products, trusted sellers, and unbeatable prices – all in one place.
                    </p>
                    <button onClick={
                      () => {
                       navigate("/login")
                      }
                    } className="w-[222px] h-[54px] bg-[rgb(184,142,47)] text-[white] font-bold text-[15px] mt-6">
                        Start Shopping
                    </button>
                </div>
            </section>
        </>
    );
};

export default Hero;
