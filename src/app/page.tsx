import { AbstractLines } from "@/public/icons/AbstractLines"
import { Lightning } from "@/public/icons/Lightning"
import Image from "next/image"
import Link from "next/link"
import { PartnerCarousel } from "../entities/Carousel"
import { ButtonPrimary, ButtonWhite, VideoPlayBtn } from "../shared/ui/Button"
import { Courses } from "../widgets/Courses"

export default function Home() {
	return (
		<>
			<section>
				<div className="container">
					<div className="py-[100px]">
						<div className="relative w-fit mx-auto flex items-center gap-2.5 border border-white-95 rounded-xl p-3.5 lg:px-5 lg:py-3.5 mb-5">
							<div className="absolute -left-3 -top-3 lg:-left-6 lg:-top-6">
								<AbstractLines />
							</div>
							<div className="rounded-md p-3.5 bg-orange-95">
								<Lightning />
							</div>
							<h1 className="font-semibold text-lg sm:text-2xl lg:text-4xl xl:text-5xl text-grey-10">
								<span className="text-orange-50">Unlock</span> Your Creative
								Potential
							</h1>
						</div>
						<h2 className="font-medium text-xl md:text-2xl xl:text-4xl text-center text-grey-15 mb-2.5">
							with Online Design and Development Courses.
						</h2>
						<p className="text-sm md:text-base lg:text-lg text-center text-grey-15 mb-[60px]">
							Learn from Industry Experts and Enhance Your Skills.
						</p>
						<div className="w-fit mx-auto flex items-center gap-3">
							<Link href="#">
								<ButtonPrimary text="Get Started Now" />
							</Link>
							<Link href="#">
								<ButtonWhite text="View Pricing" />
							</Link>
						</div>
					</div>
					<PartnerCarousel />
					<div className="relative overflow-hidden rounded-xl mt-[100px] mb-[50px]">
						<div className="absolute inset-0 bg-black opacity-20"></div>
						<Image
							src="/images/video-preview.png"
							width={1596}
							height={800}
							alt="Video preview"
							className="object-cover aspect-video"
						/>
						<VideoPlayBtn />
					</div>
				</div>
			</section>
			<Courses />
		</>
	)
}
