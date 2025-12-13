import { ButtonPrimary } from "@/src/shared/ui/Button"
import Image from "next/image"
import Link from "next/link"

const Header = () => {
	return (
		<header className="sticky top-0 z-10 pt-5 pb-6 border-b border-b-white-95 bg-white">
			<div className="container flex items-center justify-between">
				<div className="flex items-center gap-[50px] lg:gap-[75px]">
					<Link href="/">
						<Image
							src={"/icons/Logo.svg"}
							width={54}
							height={54}
							alt="Logo"
							className="w-10 h-10 lg:w-14 lg:h-14"
						/>
					</Link>
					<ul className="hidden md:flex items-center gap-[25px] lg:gap-[50px]">
						<li className="text-sm lg:text-base">
							<Link href="#">Home</Link>
						</li>
						<li className="text-sm lg:text-base">
							<Link href="#">Courses</Link>
						</li>
						<li className="text-sm lg:text-base">
							<Link href="#">About Us</Link>
						</li>
						<li className="text-sm lg:text-base">
							<Link href="#">Pricing</Link>
						</li>
						<li className="text-sm lg:text-base">
							<Link href="#">Contact</Link>
						</li>
					</ul>
				</div>
				<div className="flex items-center gap-4">
					<div className="flex items-center gap-5 md:gap-[30px]">
						<Link href={"#"} className="text-sm lg:text-base">
							SignUp
						</Link>
						<Link href={"#"}>
							<ButtonPrimary text="Login" />
						</Link>
					</div>
					<button className="md:hidden w-6 h-4 group flex flex-col items-end justify-between cursor-pointer">
						<span className="block w-full h-0.5 rounded-md bg-black group-hover:bg-orange-50 duration-300"></span>
						<span className="block w-full h-0.5 rounded-md bg-black group-hover:bg-orange-50 duration-300"></span>
						<span className="block group-hover:w-full w-3/4 h-0.5 rounded-md bg-black group-hover:bg-orange-50 duration-300"></span>
					</button>
				</div>
			</div>
		</header>
	)
}

export default Header
