import React, {useState} from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-cards"; // 👈 cards effect css
import {Navigation, EffectCards} from "swiper/modules";


const movies = [
    {
        id: 1,
        title: "Money Heist",
        desc: "Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his plan.",
        img: "/download-3.jpg",
        thumb: "/download-3.jpg",
        rating: "8.3",
        year: "2017",
        duration: "70m",
    },
    {
        id: 2,
        title: "The Witcher",
        desc: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
        img: "/download.jpg",
        thumb: "/download.jpg",
        rating: "8.1",
        year: "2019",
        duration: "60m",
    },
    {
        id: 3,
        title: "Peaky Blinders",
        desc: "A gangster family epic set in 1919 Birmingham, following a gang who sew razor blades in the peaks of their caps, and their fierce boss Tommy Shelby.",
        img: "/download-1.jpg",
        thumb: "/download-1.jpg",
        rating: "8.8",
        year: "2013",
        duration: "55m",
    },
    {
        id: 4,
        title: "Money Heist",
        desc: "Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his plan.",
        img: "/download-2.jpg",
        thumb: "/download-2.jpg",
        rating: "8.3",
        year: "2017",
        duration: "70m",
    },
    {
        id: 5,
        title: "Money Heist",
        desc: "Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his plan.",
        img: "/fun-time-logo.png",
        thumb: "/fun-time-logo.png",
        rating: "8.3",
        year: "2017",
        duration: "70m",
    }
];

const SectionOneSwiper = () => {
    const [activeMovie, setActiveMovie] = useState(movies[0]);

    return (
        <div>
            {/* Hero Section */}
            <div className="relative h-[800px] w-full bg-cover flex flex-col justify-end overflow-hidden"
                // style={{
                //     backgroundImage: ` url(${activeMovie.img})`,
                //     backgroundSize: "cover",
                //     // backgroundPosition: "center",
                // }}
            >
                <img
                    src={activeMovie.img}
                    alt={activeMovie.title}
                    className="absolute inset-0 w-full h-full object-contain" // 👈 contain ensures full image
                />
                <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-transparent to-transparent"></div>

                <div className="relative z-10 px-10 pb-12 flex items-center justify-between">

                    <div className="text-white max-w-lg">
                        <h1 className="text-5xl font-bold">{activeMovie.title}</h1>
                        <div className="flex items-center gap-3 mt-3">
                            <span className="ml-2 font-bold">{activeMovie.rating}</span>
                            <span className="bg-yellow-600 text-xs px-2 py-0.5 rounded"> IMDb </span>
                            <span className="bg-red-600 text-xs px-2 py-0.5 rounded">  NETFLIX </span>
                        </div>

                        <div className="flex items-center gap-4 mt-3">
                            <span className="text-sm">{activeMovie.year}</span>
                            <span className="bg-gray-700 text-xs px-2 py-0.5 rounded"> {activeMovie.duration} </span>
                        </div>

                        <p className="mt-4 text-gray-300">{activeMovie.desc}</p>

                        <div className="mt-6 flex gap-4">
                            <button
                                className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-md flex items-center gap-2 font-medium">
                                ▶ Watch Movie
                            </button>
                            <button
                                className="bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-md flex items-center gap-2 font-medium">
                                ℹ More Info
                            </button>
                        </div>
                    </div>


                    <div className='w-[500px]'>
                        <Swiper
                            effect={"cards"}
                            grabCursor={true}
                            // loop={true} // 👈 loop enabled
                            // modules={[EffectCards, Navigation]}
                            modules={[EffectCards]}
                            className="w-[200px] h-[200px]"
                            onSlideChange={(swiper) => {
                                const currentIndex = swiper.realIndex; // 👈 realIndex use kare loop ke liye
                                setActiveMovie(movies[currentIndex]);
                            }}
                            simulateTouch={true}
                        >
                            {movies.map((movie, index) => (
                                <SwiperSlide key={index}>
                                    <div
                                        className={`relative w-full h-full rounded-xl overflow-hidden cursor-pointer`}
                                    >
                                        <img
                                            src={movie.thumb}
                                            alt={movie.title}
                                            className="w-full h-full object-cover"
                                        />
                                        <div
                                            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                                            <h3 className="text-sm font-medium">{movie.title}</h3>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SectionOneSwiper;