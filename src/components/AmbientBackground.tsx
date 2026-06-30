import { useEffect, useState } from "react";

import useIsMobile from "../hooks/useIsMobile";

import {
    desktopImages,
    mobileImages,
} from "../config/backgroundImages";

export default function AmbientBackground() {

    const isMobile = useIsMobile();

    const images = isMobile
        ? mobileImages
        : desktopImages;

    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {

        const interval = setInterval(() => {

            setCurrentImage((prev) => {

                return (prev + 1) % images.length;

            });

        }, 5000);

        return () => clearInterval(interval);

    }, [images]);

    return (

        <div className="fixed inset-0 -z-50 overflow-hidden">

            {images.map((image, index) => (

                <img
                    key={image}
                    src={image}
                    alt=""
                    aria-hidden="true"
                    className={`
                        absolute
                        inset-0

                        h-full
                        w-full

                        object-cover

                        transition-all
                        duration-[2000ms]
                        ease-in-out

                        ${currentImage === index
                            ? "opacity-100 scale-105"
                            : "opacity-0 scale-100"
                        }
                    `}
                />

            ))}

            {/* Optional overlay */}

            <div className="absolute inset-0 bg-white/35" />

        </div>

    );
}