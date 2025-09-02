import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation"; // 🔑 arrows show karva mate jaruri

const ImageSlider = ({ images }) => {
    return (
        <Swiper
            modules={[Navigation]}
            navigation
            spaceBetween={20}
            slidesPerView={1}
            className="rounded-2xl shadow-md"
        >
            {images.map((img, index) => (
                <SwiperSlide key={index}>
                    <img
                        src={URL.createObjectURL(img)}
                        alt={`Spa Image ${index + 1}`}
                        className="w-full h-64 object-cover rounded-2xl"
                    />
                </SwiperSlide>
            ))}
        </Swiper>
    );
};

export default ImageSlider;
