function TopBar({ onClose }) {
  return (
    <div className="bg-black text-white py-2.5 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-center relative">
        <p className="text-sm font-medium text-center">
          Sign up and get 20% off your first order.{' '}
          <a href="#" className="underline hover:no-underline">
            Sign Up Now
          </a>
        </p>
        <button
          onClick={onClose}
          className="absolute right-0 text-white hover:text-gray-300 transition-colors"
          aria-label="Close"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default TopBar

