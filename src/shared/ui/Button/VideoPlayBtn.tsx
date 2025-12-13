const VideoPlayBtn = () => {
	return (
		<button className="min-w-[72px] h-[72px] grid place-content-center border-4 border-white/30 rounded-full bg-white/20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hover:bg-white/30 transition cursor-pointer">
			<svg
				width="28"
				height="33"
				viewBox="0 0 28 33"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					d="M5.05989 0.51376C2.86242 -0.871605 0 0.707595 0 3.30531V29.2238C0 31.8215 2.86242 33.4007 5.05989 32.0154L25.616 19.0561C27.6694 17.7615 27.6694 14.7676 25.616 13.473L5.05989 0.51376Z"
					fill="white"
				/>
			</svg>
		</button>
	)
}

export default VideoPlayBtn
