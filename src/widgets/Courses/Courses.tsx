import { CourseCard } from "@/src/entities/Card"
import { ButtonWhite } from "@/src/shared/ui/Button"

const Courses = () => {
	return (
		<section className="py-[50px]">
			<div className="container">
				<h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-grey-15 mb-4 lg:mb-8">
					Our Courses
				</h2>
				<div className="flex flex-col lg:flex-row lg:justify-between gap-5 mb-20">
					<p className="w-3/4 text-sm md:text-base lg:text-lg text-grey-35">
						Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget
						elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum
						eget habitasse in velit fringilla feugiat senectus in.
					</p>
					<ButtonWhite text="View all" />
				</div>
				<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
					{[...Array(6)].map((_, index) => (
						<CourseCard key={index} />
					))}
				</div>
			</div>
		</section>
	)
}

export default Courses
