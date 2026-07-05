export default function Buttons_1({ text, variant = 'primary', onClick }) {
  const baseStyles = 'px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 active:scale-95';
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-600 text-white border-none hover:bg-gray-700',
    success: 'bg-green-600 text-white border-none hover:bg-green-700',
    danger: 'bg-red-600 text-white border-none hover:bg-red-700',
    warning: 'bg-yellow-600 text-white border-none hover:bg-yellow-700',
    info: 'bg-cyan-600 text-white border-none hover:bg-cyan-700',
    light: 'bg-gray-200 text-gray-800 border-none hover:bg-gray-300',
    dark: 'bg-gray-800 text-white border-none hover:bg-gray-900',
  }

  return (
    <button className={`${baseStyles} ${variants[variant]}`} onClick={onClick}>
      {text}
    </button>
  );
}