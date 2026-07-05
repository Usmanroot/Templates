export default function Buttons_2({ text, variant = 'primary', onClick }) {
  const baseStyles = 'px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 active:scale-95';
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-white hover:text-blue-600 hover:border-[2px] hover:border-blue-600',
    secondary: 'bg-gray-600 text-white hover:bg-white hover:text-gray-600 hover:border-[2px] hover:border-gray-600',
    success: 'bg-green-600 text-white hover:bg-white hover:text-green-600 hover:border-[2px] hover:border-green-600',
    danger: 'bg-red-600 text-white hover:bg-white hover:text-red-600 hover:border-[2px] hover:border-red-600',
    warning: 'bg-yellow-600 text-white hover:bg-white hover:text-yellow-600 hover:border-[2px] hover:border-yellow-600',
    info: 'bg-cyan-600 text-white hover:bg-white hover:text-cyan-600 hover:border-[2px] hover:border-cyan-600',
    light: 'bg-gray-200 text-gray-800 hover:bg-white hover:text-gray-800 hover:border-[2px] hover:border-gray-800',
    dark: 'bg-gray-800 text-white hover:bg-white hover:text-gray-800 hover:border-[2px] hover:border-gray-800',
  }

  return (
    <button className={`${baseStyles} ${variants[variant]}`} onClick={onClick}>
      {text}
    </button>
  );
}