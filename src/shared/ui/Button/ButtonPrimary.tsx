const ButtonPrimary = ({ text }: { text: string }) => {
	return (
		<button className="px-5 py-3 bg-orange-50 rounded-md text-sm text-white cursor-pointer">
			{text}
		</button>
	)
}

export default ButtonPrimary
