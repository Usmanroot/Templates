export default function Buttons_gradient({ text, variant = 'primary', onClick }) {
    const baseStyles = 'px-8 py-4 text-[20px] font-semibold rounded-xl transition-all duration-300 hover:scale-105 active:scale-95';
    const variants = {
        primary: 'bg-gradient-to-r from-[#04a1c4] via-[#2c60e6] to-[#04a1c4] bg-[length:200%_auto] bg-left text-white hover:bg-right',
    }


    return (
        <button className={`${baseStyles} ${variants[variant]}`} onClick={onClick}>
            {text}
        </button>
    );
}