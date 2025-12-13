import Image from "next/image"

const CourseCard = () => {
	return (
		<div className="border border-white-95 rounded-xl bg-white px-3 sm:px-6 py-2.5 sm:py-5">
			<div className="rounded-lg overflow-hidden">
				<Image
					src={"/images/course-image.png"}
					width={520}
					height={300}
					alt="Course image"
					className="aspect-video"
				/>
			</div>
			<div className="my-6 lg:my-[30px] flex flex-col gap-4 lg:gap-6">
				<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-y-3.5">
					<div className="flex items-center gap-3">
						<div className="border border-white-95 rounded-lg px-3 py-2 bg-white text-sm lg:text-base">
							4 Weeks
						</div>
						<div className="border border-white-95 rounded-lg px-3 py-2 bg-white text-sm lg:text-base">
							Beginner
						</div>
					</div>
					<span className="font-medium text-lg lg:text-xl text-grey-15">
						By John Smith
					</span>
				</div>
				<div>
					<h3 className="font-semibold text-lg md:text-xl lg:text-2xl text-grey-15 mb-2.5 lg:mb-3.5">
						Web Design Fundamentals
					</h3>
					<p className="text-sm lg:text-base">
						Learn the fundamentals of web design, including HTML, CSS, and
						responsive design principles. Develop the skills to create visually
						appealing and user-friendly websites.
					</p>
				</div>
			</div>
			<button className="border border-white-95 rounded-lg px-6 py-2 md:py-4 w-full bg-white-97 cursor-pointer font-medium text-sm lg:text-base text-grey-15 hover:bg-white-95 transition">
				Get it Now
			</button>
		</div>
	)
}

export default CourseCard
