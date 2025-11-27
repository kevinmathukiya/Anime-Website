import MoviesCard from "@/app/components/HomeDashboard/MoviesCard/MoviesCard";
import styles from "./LatestReleases.module.css";
import {Swiper, SwiperSlide} from "swiper/react";
import './LatestReleases.css'
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Navigation, Pagination} from 'swiper/modules'
import {CircleArrowLeft, CircleArrowRight} from "lucide-react";


const movies = [
    {
        title: "Mikadono Sanshimai wa Angai, Choroi.",
        year: "2025",
        genre: "Comedy",
        thumbnail: "/download-1.jpg"
    },
    {
        title: "New PANTY & STOCKING with GARTERBELT",
        year: "2025",
        genre: "Action",
        thumbnail: "/download-2.jpg"
    },
    {
        title: "Jigoku Sensei Nube (2025)",
        year: "2025",
        genre: "Action",
        thumbnail: "/download-3.jpg"
    },
    {
        title: "Onmyo Kaiten Re:verse",
        year: "2025",
        genre: "Action",
        thumbnail: "/download.jpg"
    },
    {
        title: "Kizu darake Seijo yori Houfuku wo Komete",
        year: "2025",
        genre: "Fantasy",
        thumbnail: "/download-1.jpg"
    }
];

const NewReleases = () => {


    return (
        <section className={styles.latestReleasesSection}>

            <div className={styles.latestReleasesTitleArrowsDiv}>
                <p className={styles.sectionTitle}>Latest Releases</p>

                <div className="flex gap-4">
                    <div className={`swiper-custom-prev`} >
                        <CircleArrowLeft className="h-10 w-10"/>
                    </div>
                    <div className={`swiper-custom-next`}>
                        <CircleArrowRight className="h-10 w-10"/>
                    </div>
                </div>
            </div>


            <Swiper
                slidesPerView={4}
                spaceBetween={24}
                pagination={{clickable: true}}
                modules={[Navigation, Pagination]}
                className={styles.swiperContainer}
                navigation={{
                    nextEl: '.swiper-custom-next',
                    prevEl: '.swiper-custom-prev',
                }}
            >
                {movies.map((movie, index) => (
                    <SwiperSlide key={index} className={styles.swiperSlide}>
                        <MoviesCard
                            title={movie.title}
                            year={movie.year}
                            genre={movie.genre}
                            thumbnail={movie.thumbnail}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default NewReleases;
