import * as React from "react"

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string
  alt?: string
  initials?: string
}

export const Avatar: React.FC<AvatarProps> = ({ src, alt, initials, className, ...props }) => {
  return (
    <div
      className={`inline-flex items-center justify-center w-10 h-10 rounded-full bg-gray-200 text-gray-600 font-bold text-lg ${className ?? ''}`}
      {...props}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover rounded-full"
        />
      ) : initials ? (
        <span>{initials}</span>
      ) : (
        <span>
          <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="#E5E7EB" />
            <path d="M12 12a5 5 0 100-10 5 5 0 000 10zM12 14c-4.418 0-8 2.239-8 5v1h16v-1c0-2.761-3.582-5-8-5z" fill="#9CA3AF" />
          </svg>
        </span>
      )}
    </div>
  )
} 