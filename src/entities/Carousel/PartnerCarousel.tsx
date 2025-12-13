"use client"

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react"

// Import Swiper styles
import Image from "next/image"
import "swiper/css"
import styles from "./style.module.css"

const PartnerCarousel = () => {
	return (
		<Swiper
			slidesPerView={1}
			breakpoints={{
				460: {
					slidesPerView: 2,
				},
				768: {
					slidesPerView: 3,
				},
				1024: {
					slidesPerView: 5,
				},
				1240: {
					slidesPerView: 7,
				},
			}}
			className={styles.slide}
		>
			{[...Array(7)].map((_, index) => (
				<SwiperSlide key={index} className={styles.slideItem}>
					<div>
						<Image
							src={"/icons/partner_logo.svg"}
							width={68}
							height={32}
							alt="Partner logo"
							className="mx-auto"
						/>
					</div>
				</SwiperSlide>
			))}
		</Swiper>
	)
}

export default PartnerCarousel
