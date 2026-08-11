
interface ButtonProps {
    label: string;
    onClick: () => void;
    variant: 'primary' | 'secondary' | 'danger';
    disabled?: boolean;
}

const variantClasses: Record<ButtonProps['variant'], string> = {
    primary: 'px-4 py-2 rounded-md btn-primary bg-blue-500 text-white',
    secondary: 'px-4 py-2 rounded-md btn-secondary bg-gray-300 text-black',
    danger: 'px-4 py-2 rounded-md btn-danger bg-red-500 text-white'
}

const disabledClass = 'opacity-50 cursor-not-allowed'

export function Button({ label, onClick, variant, disabled = false }: ButtonProps) {
    return (
        <button
        className={`${variantClasses[variant]} ${disabled ? disabledClass : ''}`}
        onClick={onClick}
        disabled={disabled}
        >
         {label}
        </button>
    )
}