import type { FC, SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

export const ReactTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348" className={className} {...props}>
    <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
    <g stroke="#61DAFB" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

export const JavaScriptTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <rect width="128" height="128" rx="16" fill="#F7DF1E" />
    <path fill="#000000" d="M29.803 108.384l11.173-6.848c2.24 3.797 4.267 6.997 9.067 6.997 4.693 0 7.68-1.92 7.68-9.387V55.616H71.74v43.712c0 13.973-8.213 20.267-20.48 20.267-11.093 0-17.707-5.76-21.457-11.211zm48.512-1.92l11.093-6.421c3.136 5.12 7.68 8.96 14.507 8.96 6.08 0 10.027-3.093 10.027-7.467 0-5.12-4.053-6.933-10.88-9.813l-3.733-1.6c-10.773-4.587-17.92-10.347-17.92-22.187 0-11.307 8.853-19.84 22.72-19.84 9.92 0 16.96 3.627 21.653 11.947l-10.347 6.613c-2.347-4.16-5.227-6.293-11.307-6.293-4.48 0-7.893 2.667-7.893 6.613 0 4.48 2.88 6.293 9.387 9.067l3.733 1.6c12.373 5.333 19.52 11.093 19.52 23.04 0 13.227-10.347 20.693-24.533 20.693-13.867 0-22.613-6.827-26.77-14.906z" />
  </svg>
);

export const TypeScriptTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <rect width="128" height="128" rx="16" fill="#3178C6" />
    <path fill="#FFFFFF" d="M37.6 50.006h40.32v12.468H57.72v43.052H43.64V62.474H37.6V50.006zm38.16 38.384c2.56 3.84 7.68 6.4 14.72 6.4 7.04 0 11.52-3.84 11.52-8.96 0-5.76-4.48-8.32-12.8-11.52-12.8-5.12-18.56-10.24-18.56-20.48 0-11.52 9.6-19.84 23.68-19.84 10.24 0 18.56 4.48 22.4 12.16l-10.88 6.4c-1.92-3.84-5.76-5.76-11.52-5.76-6.4 0-10.24 3.2-10.24 7.68 0 4.48 3.84 6.4 11.52 9.6 13.44 5.12 19.84 10.24 19.84 21.12 0 13.44-10.88 21.76-25.6 21.76-13.44 0-21.76-5.76-26.24-13.44l12.16-7.04z" />
  </svg>
);

export const HTMLTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <path fill="#E44D26" d="M19.057 113.685L9.914 11.086h108.172l-9.143 102.599L64 127.314z" />
    <path fill="#F16529" d="M64 116.8l37.829-10.486 7.543-84.571H64z" />
    <path fill="#EBEBEB" d="M64 54.857H47.429l-1.143-13.143H64V28.571H33.371l3.543 39.429H64zm0 33.943l-.114.029-15.657-4.229-.971-11.457H34.057l1.943 22.514L64 100.914z" />
    <path fill="#FFFFFF" d="M64 54.857h16.571l-1.6 17.714L64 76.8v13.257l27.886-7.743.229-2.571 3.2-35.886.343-3.857H64zm0-26.286v13.143h32.229l.343-3.857.8-9.286z" />
  </svg>
);

export const CSSTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <path fill="#1572B6" d="M19.057 113.685L9.914 11.086h108.172l-9.143 102.599L64 127.314z" />
    <path fill="#33A9DC" d="M64 116.8l37.829-10.486 7.543-84.571H64z" />
    <path fill="#EBEBEB" d="M64 55.429H47.543l-1.143-13.143H64V29.143H33.486l3.543 39.429H64zm0 33.943l-.114.029-15.657-4.229-.971-11.457H34.171l1.943 22.514L64 101.486z" />
    <path fill="#FFFFFF" d="M64 68.571h15.429l-1.486 16.571L64 89.257V102.4l27.771-7.714 3.771-42.4h-31.542zm0-39.429v13.143h33.371l.8-9.286.343-3.857z" />
  </svg>
);

export const TailwindTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <path fill="#38BDF8" d="M64 19.2C44.8 19.2 32.8 28.8 28 48c8-9.6 17.6-12.8 27.2-10.4 5.486 1.371 9.406 5.349 13.743 9.749C76.011 54.514 87.886 66.514 112 66.514c19.2 0 31.2-9.6 36-28.8-8 9.6-17.6 12.8-27.2 10.4-5.486-1.371-9.406-5.349-13.743-9.749C100 31.2 88.114 19.2 64 19.2zM28 66.514C8.8 66.514-3.2 76.114-8 95.314c8-9.6 17.6-12.8 27.2-10.4 5.486 1.371 9.406 5.349 13.743 9.749C39.989 101.771 51.886 113.829 76 113.829c19.2 0 31.2-9.6 36-28.8-8 9.6-17.6 12.8-27.2 10.4-5.486-1.371-9.406-5.349-13.743-9.749C64 78.4 52.114 66.514 28 66.514z" transform="scale(0.85) translate(10, 5)" />
  </svg>
);

export const BootstrapTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <rect width="128" height="128" rx="28" fill="#7952B3" />
    <path fill="#FFFFFF" d="M40.96 28.16h27.392c10.368 0 17.28 2.304 21.632 6.656 3.968 3.968 5.888 9.6 5.888 16.512 0 7.936-3.712 13.824-10.752 17.152v.64c9.344 2.688 14.72 9.472 14.72 19.328 0 8.064-2.688 14.72-7.808 19.2-5.76 5.12-14.08 7.552-25.216 7.552H40.96V28.16zm18.304 30.72h8.96c5.888 0 9.728-.896 12.032-2.816 2.432-1.92 3.584-4.864 3.584-8.832 0-7.552-4.992-10.752-14.72-10.752h-9.856v22.4zm0 38.272h10.624c6.656 0 11.008-1.28 13.568-3.712 2.688-2.432 3.968-5.888 3.968-10.368 0-4.608-1.408-8.192-4.224-10.496-2.816-2.432-7.552-3.456-14.208-3.456H59.264v28.032z" />
  </svg>
);

export const PythonTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <defs>
      <linearGradient id="python-grad-a" x1="16.906" y1="9.497" x2="80.648" y2="72.062" gradientUnits="userSpaceOnUse">
        <stop stopColor="#387EB8" />
        <stop offset="1" stopColor="#366994" />
      </linearGradient>
      <linearGradient id="python-grad-b" x1="43.513" y1="51.815" x2="114.341" y2="120.73" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFE052" />
        <stop offset="1" stopColor="#FFC331" />
      </linearGradient>
    </defs>
    <path fill="url(#python-grad-a)" d="M63.393 2.032c-15.011 0-24.167 1.341-28.513 3.964-6.49 3.918-6.107 12.18-6.107 18.308v13.791h35.253v4.597H18.795C12.667 42.692 2 46.85 2 64.122c0 14.887 8.324 20.985 19.349 20.985h9.388V72.936c0-6.72 6.002-12.637 12.637-12.637h35.042c5.802 0 10.531-4.882 10.531-10.722V24.304c0-5.84-4.882-10.235-10.722-10.963-7.514-.938-16.711-1.309-24.832-1.309zm-13.68 10.54a4.015 4.015 0 1 1 0 8.03 4.015 4.015 0 0 1 0-8.03z" />
    <path fill="url(#python-grad-b)" d="M64.607 125.968c15.011 0 24.167-1.341 28.513-3.964 6.49-3.918 6.107-12.18 6.107-18.308V89.905H63.974v-4.597h45.231c6.128 0 16.795-4.158 16.795-21.43 0-14.887-8.324-20.985-19.349-20.985h-9.388v12.171c0 6.72-6.002 12.637-12.637 12.637H49.584c-5.802 0-10.531 4.882-10.531 10.722v25.271c0 5.84 4.882 10.235 10.722 10.963 7.514.938 16.711 1.309 24.832 1.309zm13.68-10.54a4.015 4.015 0 1 1 0-8.03 4.015 4.015 0 0 1 0 8.03z" />
  </svg>
);

export const FastAPITechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <circle cx="64" cy="64" r="62" fill="#009688" />
    <path fill="#FFFFFF" d="M68.8 19.2L28.8 73.6h32l-4.8 35.2 43.2-54.4H67.2l1.6-35.2z" />
  </svg>
);

export const JavaTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <path fill="#5382A1" d="M46.732 94.463s-5.698 3.528 3.962 4.772c11.706 1.506 17.702 1.344 30.638-1.397 0 0 4.544 2.848-4.992 5.09-17.73 4.172-36.98 2.218-42.316-2.936-4.664-4.512 3.12-5.46 12.708-5.529zm-4.32-15.115s-6.272 4.56 3.232 5.872c12.384 1.712 23.36 1.872 40.736-1.856 0 0 3.168 2.4-5.408 4.432-17.072 4.048-37.408 2.816-43.904-2.88-5.808-5.088.384-5.52 5.344-5.568zm25.568-30.848c4.272 4.912-1.152 9.344-1.152 9.344s10.896-5.584 5.888-12.448c-4.704-6.432-8.384-9.664 11.232-20.736 0 0-23.824 5.92-15.968 23.84zm18.368 20.896s4.656-4.976-4.464-9.36c-11.856-5.712-7.296-12.624-3.856-18.048-9.824 4.88-12.832 12.496-5.472 17.68 9.312 6.576 6.304 9.392 13.792 9.728zm-26.688-34.96c4.272 4.912-1.152 9.344-1.152 9.344s10.896-5.584 5.888-12.448c-4.704-6.432-8.384-9.664 11.232-20.736 0 0-23.824 5.92-15.968 23.84zm37.232 68.752s4.944 2.384-4.064 4.288c-16.736 3.536-39.776 3.088-53.536-.784-4.832-1.36-1.504-4.24 2.56-4.528 4.272-.304 6.704-.192 6.704-.192s-7.536-4.944 7.648-5.36c18.528-.512 30.736.08 43.184 3.776 3.824 1.136-2.512 2.768-2.512 2.768l.016.032zm7.648-18.432c6.128-10.496-3.328-14.736-8.912-16.496-3.824-1.2-7.392-1.552-7.392-1.552s2.784.816 4.368 1.952c4.32 3.088 5.792 6.272 1.28 11.872-6.528 8.112-2.192 12.352 10.656 4.224z" />
    <path fill="#E76F00" d="M102.608 103.888c-3.12 11.136-24.896 14.656-48.448 14.72-21.728.064-42.368-2.912-45.712-13.68-1.552-4.992 2.4-7.856 6.304-9.76 4.256-2.08 10.048-2.704 10.048-2.704s-4.624-2.56-9.792-.768c-7.248 2.512-10.512 7.024-7.44 12.592 5.056 9.168 28.528 14.368 53.072 13.984 26.688-.416 47.952-6.496 46.128-15.696-1.12-5.648-8.112-7.072-8.112-7.072s4.992.832 3.952 8.384z" />
  </svg>
);

export const CTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <path fill="#00599C" d="M116.267 56.533L67.733 8c-2.133-2.133-5.333-2.133-7.467 0L11.733 56.533c-2.133 2.133-2.133 5.333 0 7.467L60.267 112.533c2.133 2.133 5.333 2.133 7.467 0l48.533-48.533c2.133-2.133 2.133-5.333 0-7.467z" />
    <path fill="#FFFFFF" d="M64 29.867c-18.88 0-34.133 15.253-34.133 34.133 0 18.88 15.253 34.133 34.133 34.133 12.587 0 23.573-6.827 29.44-17.28l-14.72-8.533c-3.413 5.973-9.813 9.813-14.72 9.813-10.027 0-18.133-8.107-18.133-18.133S53.973 45.867 64 45.867c4.907 0 11.307 3.84 14.72 9.813l14.72-8.533C87.573 36.693 76.587 29.867 64 29.867z" />
  </svg>
);

export const SpringBootTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <path fill="#6DB33F" d="M116.267 56.533L67.733 8c-2.133-2.133-5.333-2.133-7.467 0L11.733 56.533c-2.133 2.133-2.133 5.333 0 7.467L60.267 112.533c2.133 2.133 5.333 2.133 7.467 0l48.533-48.533c2.133-2.133 2.133-5.333 0-7.467z" />
    <path fill="#FFFFFF" d="M64 29.867c-18.88 0-34.133 15.253-34.133 34.133 0 12.587 6.827 23.573 17.28 29.44l29.867-29.867c1.707-1.707 4.267-1.707 5.973 0 1.707 1.707 1.707 4.267 0 5.973L55.253 97.493c2.773.533 5.653.84 8.747.84 18.88 0 34.133-15.253 34.133-34.133 0-18.88-15.253-34.333-34.133-34.333z" />
  </svg>
);

export const NodeJSTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <path fill="#333333" d="M64 4.5l54.6 31.5v63L64 120.5 9.4 89V26L64 4.5z" />
    <path fill="#539E43" d="M64 10.5l49.4 28.5v57L64 114.5 14.6 86V39L64 10.5z" />
    <path fill="#FFFFFF" d="M64 42c-12.2 0-22 9.8-22 22s9.8 22 22 22 22-9.8 22-22-9.8-22-22-22zm-7 33h-6V53h6v22zm20 0h-6v-10c0-3.3-2.7-6-6-6s-6 2.7-6 6v10h-6V53h6v3.2c1.7-2 4.2-3.2 7-3.2 5 0 9 4 9 9v13z" />
  </svg>
);

export const ExpressTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <circle cx="64" cy="64" r="62" fill="#181818" stroke="#333333" strokeWidth="2" />
    <path fill="#FFFFFF" d="M30 78l12-32h8l-12 32H30zm22 0l10-16 10 16h8.8L66.8 56.8l12.8-18.8h-8.4L62 52.4 52.8 38H44l12.8 18.8L43.2 78H52zm38-16c0-9.4 7.2-16.8 16.8-16.8S123.6 52.6 123.6 62s-7.2 16.8-16.8 16.8S90 71.4 90 62zm26 0c0-5.8-4.2-10.4-9.2-10.4s-9.2 4.6-9.2 10.4 4.2 10.4 9.2 10.4 9.2-4.6 9.2-10.4z" />
  </svg>
);

export const SupabaseTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <defs>
      <linearGradient id="supabase-grad" x1="19.2" y1="12.8" x2="117.867" y2="118.4" gradientUnits="userSpaceOnUse">
        <stop stopColor="#249361" />
        <stop offset="1" stopColor="#3ECF8E" />
      </linearGradient>
    </defs>
    <path fill="url(#supabase-grad)" d="M71.467 12.8L19.2 74.133c-2.133 2.667 0 6.4 3.2 6.4h35.733v34.667c0 3.733 4.8 5.867 7.467 3.2l52.267-61.333c2.133-2.667 0-6.4-3.2-6.4H78.933V16c0-3.733-4.8-5.867-7.466-3.2z" />
  </svg>
);

export const MySQLTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <path fill="#00758F" d="M101.333 54.4c-1.6-8.533-7.467-15.467-15.467-18.667-5.333-2.133-10.667-2.133-16-.533-6.933 2.133-12.267 6.933-16 13.333-3.733 6.4-5.333 13.867-4.8 21.333.533 7.467 3.733 14.4 9.067 19.733 5.333 5.333 12.267 8.533 19.733 9.067 7.467.533 14.933-1.6 21.333-5.867l-4.267-6.4c-4.8 3.2-10.667 4.8-16 4.267-5.867-.533-11.2-3.2-15.467-7.467-4.267-4.267-6.4-9.6-6.933-15.467-.533-5.867 1.067-11.2 4.267-16 2.667-4.8 6.933-8.533 12.267-10.133 3.733-1.067 8-1.067 11.733.533 5.867 2.133 10.133 7.467 11.2 13.867 1.067 6.4-1.067 12.8-5.333 17.6l5.333 5.333c5.867-6.4 8.533-15.467 6.933-24.533z" />
    <path fill="#F29111" d="M88 68.267c-1.6 2.133-3.733 3.2-6.4 3.2s-4.8-1.067-6.4-3.2c-1.6-2.133-1.6-4.8 0-6.933 1.6-2.133 3.733-3.2 6.4-3.2s4.8 1.067 6.4 3.2c1.6 2.133 1.6 4.8 0 6.933z" />
  </svg>
);

export const MongoDBTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <path fill="#47A248" d="M64.08 3.2c-1.173 0-2.187.48-2.88 1.387C54.587 13.333 33.12 43.2 33.12 66.347c0 19.893 13.973 35.413 30.987 38.187v-49.867c0-1.493 1.173-2.667 2.667-2.667s2.667 1.173 2.667 2.667v49.867c17.013-2.773 30.987-18.293 30.987-38.187 0-23.147-21.467-53.013-28.107-61.76-.693-.907-1.707-1.387-2.88-1.387z" />
    <path fill="#499D4A" d="M64.08 4.587c-.693.907-22.187 30.773-22.187 61.76 0 19.893 13.973 35.413 30.987 38.187v-99.947c-3.093 0-6.08 0-8.8 0z" />
    <path fill="#FFFFFF" d="M64.08 104.533c-.427 0-.853 0-1.333-.053V54.667c0-.747.587-1.333 1.333-1.333s1.333.587 1.333 1.333v49.813c-.427.053-.853.053-1.333.053z" />
  </svg>
);

export const PostgreSQLTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <path fill="#336791" d="M63.993 1.347C29.431 1.347 1.41 29.368 1.41 63.93c0 34.561 28.021 62.583 62.583 62.583 34.561 0 62.583-28.022 62.583-62.583 0-34.562-28.022-62.583-62.583-62.583zm36.85 79.791c-1.355 5.568-4.225 10.457-8.125 14.343-4.212 4.198-9.458 6.945-15.086 8.358v10.999H64.91V97.351c-1.282.164-2.589.248-3.917.248-1.328 0-2.635-.084-3.917-.248v17.487H44.354V103.84c-5.629-1.413-10.874-4.16-15.087-8.358-3.9-3.886-6.77-8.775-8.124-14.343-1.401-5.748-1.077-11.839.923-17.408 2.062-5.744 5.922-10.643 10.932-14.075 5.378-3.684 11.815-5.627 18.361-5.627 5.753 0 11.393 1.494 16.326 4.316 4.933-2.822 10.573-4.316 16.326-4.316 6.546 0 12.983 1.943 18.361 5.627 5.01 3.432 8.87 8.331 10.932 14.075 2 5.569 2.324 11.66.923 17.408z" />
    <path fill="#FFFFFF" d="M64 35.84c-6.848 0-13.44 2.304-18.752 6.528-4.608 3.648-7.936 8.64-9.472 14.336-1.536 5.696-1.024 11.776 1.472 17.152 2.496 5.376 6.912 9.664 12.288 12.16v12.288h8.96V87.04c1.792.256 3.584.384 5.504.384s3.712-.128 5.504-.384v11.264h8.96V86.016c5.376-2.496 9.792-6.784 12.288-12.16 2.496-5.376 3.008-11.456 1.472-17.152-1.536-5.696-4.864-10.688-9.472-14.336C87.44 38.144 80.848 35.84 74 35.84H64z" />
    <circle cx="51.2" cy="61.44" r="4.48" fill="#336791" />
    <circle cx="76.8" cy="61.44" r="4.48" fill="#336791" />
  </svg>
);

export const MongooseTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <circle cx="64" cy="64" r="62" fill="#880000" />
    <path fill="#FFFFFF" d="M93.333 40c-6.4-4.267-13.867-4.8-20.267-2.133-2.667 1.067-5.333 2.667-7.467 4.8L50.667 27.733C48.533 25.6 45.333 24.533 42.133 24.533c-6.4 0-11.733 5.333-11.733 11.733 0 3.2 1.067 6.4 3.2 8.533L45.867 57.067c-2.133 2.133-3.733 4.8-4.8 7.467-2.667 6.4-2.133 13.867 1.067 19.733 4.267 7.467 11.733 12.267 19.733 12.8 4.8 0 9.6-1.6 13.867-4.8l16.533-16.533c4.267-4.267 6.4-9.6 6.933-14.933 1.067-5.867-.533-11.733-4.8-20.8zM44.267 44.267c-2.133 0-3.733-1.6-3.733-3.733s1.6-3.733 3.733-3.733 3.733 1.6 3.733 3.733-1.6 3.733-3.733 3.733zm32 32l-16.533 16.533c-2.667 2.667-6.4 3.733-10.133 3.733-4.8-.533-9.067-3.2-11.733-7.467-2.133-3.733-2.133-8.533-.533-12.8 1.067-1.6 2.133-3.2 3.2-4.8l20.267-20.267c1.6-1.6 3.2-2.667 4.8-3.2 4.267-1.6 9.067-1.6 12.8.533 4.8 3.2 7.467 8 7.467 12.8-.533 3.733-2.133 7.467-9.6 14.933z" />
  </svg>
);

export const GitTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <path fill="#F05032" d="M125.152 57.067L70.933 2.848a9.493 9.493 0 0 0-13.44 0L44.267 16.085l16.533 16.533a10.965 10.965 0 0 1 13.867 13.867l16 16a10.965 10.965 0 1 1-6.72 6.72l-14.933-14.933v21.867a10.965 10.965 0 1 1-9.493 0V62.4a10.965 10.965 0 0 1-5.867-14.4L37.867 31.467 2.848 66.485a9.493 9.493 0 0 0 0 13.44l54.219 54.219a9.493 9.493 0 0 0 13.44 0l54.645-54.645a9.493 9.493 0 0 0 0-12.432z" />
    <circle cx="89.6" cy="74.667" r="7.467" fill="#FFFFFF" />
    <circle cx="59.733" cy="104.533" r="7.467" fill="#FFFFFF" />
    <circle cx="59.733" cy="53.333" r="7.467" fill="#FFFFFF" />
    <circle cx="74.667" cy="38.4" r="7.467" fill="#FFFFFF" />
  </svg>
);

export const GitHubTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d="M64 2C28.65 2 0 30.65 0 66c0 28.3 18.35 52.3 43.8 60.8 3.2.6 4.35-1.4 4.35-3.1 0-1.5-.05-5.5-.1-10.8-17.8 3.85-21.55-8.6-21.55-8.6-2.9-7.4-7.1-9.35-7.1-9.35-5.8-3.95.45-3.9.45-3.9 6.4.45 9.8 6.6 9.8 6.6 5.7 9.8 14.95 6.95 18.6 5.3.6-4.15 2.25-6.95 4.05-8.55-14.2-1.6-29.15-7.1-29.15-31.6 0-7 2.5-12.7 6.6-17.2-.65-1.6-2.85-8.15.65-17 0 0 5.4-1.7 17.65 6.6 5.1-1.4 10.6-2.1 16.05-2.1 5.45 0 10.95.7 16.05 2.1 12.25-8.3 17.65-6.6 17.65-6.6 3.5 8.85 1.3 15.4.65 17 4.1 4.5 6.6 10.2 6.6 17.2 0 24.6-15 29.95-29.25 31.55 2.3 2 4.35 5.9 4.35 11.9 0 8.6-.1 15.5-.1 17.6 0 1.7 1.15 3.75 4.4 3.1C109.7 118.25 128 94.25 128 66c0-35.35-28.65-64-64-64z" />
  </svg>
);

export const VSCodeTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <path fill="#2489CA" d="M96 11.2L29.6 44.8l-18.4-14a5.6 5.6 0 0 0-7.2 1.6L0 37.6a5.6 5.6 0 0 0 1.6 7.2L20 59.2 1.6 73.6A5.6 5.6 0 0 0 0 80.8l4 5.2a5.6 5.6 0 0 0 7.2 1.6l18.4-14L96 107.2a6.4 6.4 0 0 0 9.6-4.8V16a6.4 6.4 0 0 0-9.6-4.8z" />
    <path fill="#106EBE" d="M96 11.2L42.4 53.6l16.8 12.8L96 36.8V11.2z" />
    <path fill="#005A9E" d="M96 107.2V81.6L59.2 53.6l-16.8 12.8L96 107.2z" />
    <path fill="#007ACC" d="M124.8 28.8L96 11.2v96l28.8-17.6a6.4 6.4 0 0 0 3.2-5.6V34.4a6.4 6.4 0 0 0-3.2-5.6z" />
  </svg>
);

export const PostmanTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <circle cx="64" cy="64" r="62" fill="#FF6C37" />
    <path fill="#FFFFFF" d="M101.79 66.837c-.779 1.15-2.035 1.83-3.415 1.83H83.82c-.894 0-1.74-.39-2.316-1.07l-9.146-10.79c-.615-.726-1.52-1.144-2.474-1.144h-5.26v26.046c0 1.708-1.385 3.093-3.093 3.093h-4.64c-1.708 0-3.093-1.385-3.093-3.093V46.288c0-1.708 1.385-3.093 3.093-3.093h15.93c8.955 0 15.65 6.695 15.65 15.65 0 3.376-.98 6.438-2.73 8.992z" />
    <path fill="#FF6C37" d="M74.457 51.235h-9.846v10.638h9.846c2.938 0 5.319-2.381 5.319-5.319s-2.381-5.319-5.319-5.319z" />
  </svg>
);

export const IntelliJTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <defs>
      <linearGradient id="ij-grad" x1="16.4" y1="16.4" x2="111.6" y2="111.6" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F50057" />
        <stop offset="0.5" stopColor="#7C4DFF" />
        <stop offset="1" stopColor="#00E5FF" />
      </linearGradient>
    </defs>
    <rect width="128" height="128" rx="24" fill="url(#ij-grad)" />
    <rect x="16" y="16" width="96" height="96" rx="14" fill="#000000" />
    <path fill="#FFFFFF" d="M28 88h32v6H28v-6zm4-44h10v28H32V44zm24 0h10v20c0 4.8-3.2 8-8 8s-8-3.2-8-8h8v-.5c0 1.4.9 2.5 2 2.5 1.1 0 2-1.1 2-2.5V44z" />
  </svg>
);

export const LLMTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <defs>
      <linearGradient id="llm-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8B5CF6" />
        <stop offset="100%" stopColor="#D946EF" />
      </linearGradient>
    </defs>
    <rect width="128" height="128" rx="28" fill="url(#llm-grad)" />
    <path fill="#FFFFFF" d="M64 24l5.2 24.8L94 54l-24.8 5.2L64 84l-5.2-24.8L34 54l24.8-5.2L64 24zm28 52l2.6 12.4L107 91l-12.4 2.6L92 106l-2.6-12.4L77 91l12.4-2.6L92 76zm-56 0l2.6 12.4L51 91l-12.4 2.6L36 106l-2.6-12.4L21 91l12.4-2.6L36 76z" />
  </svg>
);

export const RAGTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <defs>
      <linearGradient id="rag-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0EA5E9" />
        <stop offset="100%" stopColor="#10B981" />
      </linearGradient>
    </defs>
    <rect width="128" height="128" rx="28" fill="url(#rag-grad)" />
    <path fill="#FFFFFF" d="M38 32h52c3.3 0 6 2.7 6 6v52c0 3.3-2.7 6-6 6H38c-3.3 0-6-2.7-6-6V38c0-3.3 2.7-6 6-6zm6 14v8h40v-8H44zm0 16v8h40v-8H44zm0 16v8h24v-8H44zm43.5 4.5l14 14-5.5 5.5-14-14a16 16 0 1 1 5.5-5.5zm-8.5-7.5a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" />
  </svg>
);

export const AgenticAITechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <defs>
      <linearGradient id="agentic-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F43F5E" />
        <stop offset="100%" stopColor="#8B5CF6" />
      </linearGradient>
    </defs>
    <rect width="128" height="128" rx="28" fill="url(#agentic-grad)" />
    <circle cx="64" cy="64" r="16" fill="#FFFFFF" />
    <circle cx="28" cy="40" r="10" fill="#FFFFFF" />
    <circle cx="100" cy="40" r="10" fill="#FFFFFF" />
    <circle cx="28" cy="88" r="10" fill="#FFFFFF" />
    <circle cx="100" cy="88" r="10" fill="#FFFFFF" />
    <path stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" d="M36 46l18 12M92 46L74 58M36 82l18-12M92 82L74 70M64 48V28M64 100V80" />
  </svg>
);

export const SystemDesignTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <defs>
      <linearGradient id="sys-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2563EB" />
        <stop offset="100%" stopColor="#38BDF8" />
      </linearGradient>
    </defs>
    <rect width="128" height="128" rx="28" fill="url(#sys-grad)" />
    <rect x="24" y="24" width="34" height="26" rx="6" fill="#FFFFFF" />
    <rect x="70" y="24" width="34" height="26" rx="6" fill="#FFFFFF" />
    <rect x="47" y="78" width="34" height="26" rx="6" fill="#FFFFFF" />
    <path stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" fill="none" d="M41 50v14a6 6 0 0 0 6 6h34a6 6 0 0 0 6-6V50M64 70v8" />
  </svg>
);

export const RestApiTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <defs>
      <linearGradient id="rest-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0284C7" />
        <stop offset="100%" stopColor="#0D9488" />
      </linearGradient>
    </defs>
    <rect width="128" height="128" rx="28" fill="url(#rest-grad)" />
    <path fill="#FFFFFF" d="M30 64a12 12 0 1 1 24 0 12 12 0 0 1-24 0zm44 0a12 12 0 1 1 24 0 12 12 0 0 1-24 0zM64 30a12 12 0 1 1 0 24 12 12 0 0 1 0-24zm0 44a12 12 0 1 1 0 24 12 12 0 0 1 0-24z" />
    <path stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" d="M42 64h44M64 42v44" />
  </svg>
);

export const PromptEngineeringTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <defs>
      <linearGradient id="prompt-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#6366F1" />
        <stop offset="100%" stopColor="#A855F7" />
      </linearGradient>
    </defs>
    <rect width="128" height="128" rx="28" fill="url(#prompt-grad)" />
    <rect x="22" y="28" width="84" height="60" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="4" />
    <path stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" d="M36 50l12 8-12 8M56 66h16" />
    <path fill="#FDE047" d="M96 20l3.5 10.5L110 34l-10.5 3.5L96 48l-3.5-10.5L82 34l10.5-3.5L96 20z" />
  </svg>
);

export const DockerTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <path fill="#2496ED" d="M124.587 53.653c-1.387-.96-8.96-6.08-20.907-3.84-.747-5.973-5.227-10.773-10.773-13.013l-2.027-.853-.96 1.92c-3.733 7.467-2.667 15.68 3.093 21.653-3.627 2.027-8.32 2.347-15.04 2.347H10.133C4.48 61.867 0 66.453 0 72c0 23.36 15.893 42.133 46.507 42.133 36.373 0 62.827-20.053 69.547-49.813 6.933-.533 11.2-5.12 12-6.187l-.053-.48.586-4zm-76.374-21.76H36.267v10.667h11.947V31.893zm14.934 0H51.2v10.667h11.947V31.893zm14.933 0H66.133v10.667h11.947V31.893zm-44.8 14.934H21.333v10.667H33.28V46.827zm14.933 0H36.267v10.667h11.947V46.827zm14.934 0H51.2v10.667h11.947V46.827zm14.933 0H66.133v10.667h11.947V46.827zm14.933 0H81.067v10.667H93.01V46.827z" />
  </svg>
);

export const AWSTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <rect width="128" height="128" rx="28" fill="#232F3E" />
    <path fill="#FF9900" d="M103.8 77.2c-.6-.8-4.2-.4-5.8-.2-1.7.2-2-.6-1.5-1.7 1.8-3.7 4.7-2.6 6.3-.7 1.6 1.9 1.3 5.4-.5 7.9-1.2 1.6-2.8 2.2-4.1 1.7-1.3-.5-.7-1.6.4-2.1 1.6-.7 4.6-2.5 5.2-4.9z" />
    <path fill="#FF9900" d="M30 84c16 10 38 10 56 0 1.5-.8 3 1.2 1.5 2.2-20 12-46 12-68 0-1.8-1-1-3 1.5-2.2z" />
    <path fill="#FFFFFF" d="M42.2 38.2h6.8l11.4 31.8h-6.2l-2.4-7.4H40.2l-2.4 7.4h-6.2L42.2 38.2zm7.6 19.6l-4.2-13.6-4.2 13.6h8.4zm22.4-19.6h5.8l6.4 23.4 6.6-23.4h5.8l6.6 23.4 6.4-23.4h5.6l-9.2 31.8h-5.6l-6.8-23.8-6.8 23.8h-5.6l-9.2-31.8z" />
  </svg>
);

export const VercelTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <circle cx="64" cy="64" r="62" fill="#000000" stroke="#333333" strokeWidth="2" />
    <path fill="#FFFFFF" d="M64 24L108 100H20L64 24z" />
  </svg>
);

export const RenderTechIcon: FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg width={size} height={size} viewBox="0 0 128 128" className={className} {...props}>
    <rect width="128" height="128" rx="28" fill="#000000" stroke="#333333" strokeWidth="2" />
    <path fill="#46E3B7" d="M64 20L28 40v48l36 20 36-20V40L64 20zm0 18l24 13.3-24 13.3-24-13.3L64 38zm-24 23.8l20 11.1v23.8L40 85.6V61.8zm28 34.9V72.9l20-11.1v23.8L68 96.7z" />
  </svg>
);

export function getTechIcon(name: string, size = 24) {
  const normalized = name.toLowerCase().replace(/[\s.-]/g, '');
  switch (normalized) {
    case 'react':
    case 'reactjs':
      return <ReactTechIcon size={size} />;
    case 'javascript':
    case 'js':
      return <JavaScriptTechIcon size={size} />;
    case 'typescript':
    case 'ts':
      return <TypeScriptTechIcon size={size} />;
    case 'tailwind':
    case 'tailwindcss':
    case 'tailwind-css':
      return <TailwindTechIcon size={size} />;
    case 'html':
    case 'html5':
      return <HTMLTechIcon size={size} />;
    case 'css':
    case 'css3':
      return <CSSTechIcon size={size} />;
    case 'bootstrap':
      return <BootstrapTechIcon size={size} />;
    case 'python':
      return <PythonTechIcon size={size} />;
    case 'fastapi':
      return <FastAPITechIcon size={size} />;
    case 'llm':
    case 'llms':
    case 'llmintegration':
    case 'llmintegrations':
    case 'llmapis':
    case 'llmapi':
      return <LLMTechIcon size={size} />;
    case 'promptengineering':
    case 'prompt':
    case 'prompts':
      return <PromptEngineeringTechIcon size={size} />;
    case 'rag':
      return <RAGTechIcon size={size} />;
    case 'agenticai':
    case 'agentic':
    case 'aiagent':
    case 'aiagents':
      return <AgenticAITechIcon size={size} />;
    case 'systemdesign':
    case 'systemarchitecture':
      return <SystemDesignTechIcon size={size} />;
    case 'java':
      return <JavaTechIcon size={size} />;
    case 'c':
    case 'clanguage':
    case 'cprogramming':
      return <CTechIcon size={size} />;
    case 'springboot':
    case 'spring':
      return <SpringBootTechIcon size={size} />;
    case 'nodejs':
    case 'node':
      return <NodeJSTechIcon size={size} />;
    case 'express':
    case 'expressjs':
      return <ExpressTechIcon size={size} />;
    case 'restapis':
    case 'restapi':
    case 'rest':
    case 'apis':
    case 'api':
      return <RestApiTechIcon size={size} />;
    case 'docker':
      return <DockerTechIcon size={size} />;
    case 'aws':
    case 'amazonwebservices':
      return <AWSTechIcon size={size} />;
    case 'vercel':
      return <VercelTechIcon size={size} />;
    case 'render':
      return <RenderTechIcon size={size} />;
    case 'supabase':
      return <SupabaseTechIcon size={size} />;
    case 'mysql':
      return <MySQLTechIcon size={size} />;
    case 'mongodb':
    case 'mongo':
      return <MongoDBTechIcon size={size} />;
    case 'mongoose':
      return <MongooseTechIcon size={size} />;
    case 'postgresql':
    case 'postgres':
      return <PostgreSQLTechIcon size={size} />;
    case 'git':
      return <GitTechIcon size={size} />;
    case 'github':
      return <GitHubTechIcon size={size} />;
    case 'vscode':
      return <VSCodeTechIcon size={size} />;
    case 'postman':
      return <PostmanTechIcon size={size} />;
    case 'intellij':
    case 'intellijidea':
      return <IntelliJTechIcon size={size} />;
    default:
      return <CodeTechDefaultIcon size={size} />;
  }
}

function CodeTechDefaultIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
