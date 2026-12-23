import type { SVGProps } from 'react';

export default function AwardMedalIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            {...props}
        >
            <path d="M7 4H24L32 20L22 30L7 4Z" fill="#D8AA2E" />
            <path d="M57 4H40L32 20L42 30L57 4Z" fill="#D8AA2E" />
            <circle cx="32" cy="42" r="18" fill="#D8AA2E" />
            <path
                d="M32 30.5L35.45 37.5L43.2 38.62L37.6 44.08L38.92 51.8L32 48.16L25.08 51.8L26.4 44.08L20.8 38.62L28.55 37.5L32 30.5Z"
                fill="white"
            />
        </svg>
    );
}
