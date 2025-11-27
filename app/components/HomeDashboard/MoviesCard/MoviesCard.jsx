"use client"

import Classes from './moviesCard.module.css'
import Image from 'next/image'
import {Star} from "lucide-react";

const MoviesCard = ({
  moviesName = "",
  author = "",
  year = "",
  thumbnail = "/download-1.jpg"
}) => {

    return (
        <div className={Classes.container}>
            <div className={Classes.imageContainer}>
                <Image
                  src={thumbnail}
                  alt={moviesName}
                  width={200}
                  height={400}
                  className={Classes.cardImage}
                />

                <div className={Classes.favoriteIconDiv}>
                    <Star className="h-5 w-5 text-white" />
                </div>

                <div className={Classes.content}>
                    <div className={Classes.courseInformation}>
                        <div className={Classes.authorInfo}>
                            <p className={Classes.authorName}>{year}</p>
                            <p className={Classes.authorName}>{author}</p>
                        </div>
                    </div>
                    <h3 className={Classes.title}>{moviesName}</h3>
                </div>
            </div>
        </div>
    )
}

export default MoviesCard;
