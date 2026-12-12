/* X for full-screen pages on phones */
export default function CloseIcon({ className = "" }: { className?: string }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className={`h-9 w-9 fill-none stroke-current ${className}`}
            strokeWidth="1.5"
        >
            <path d="M4 4l16 16M20 4L4 20" />
        </svg>
    );
}
