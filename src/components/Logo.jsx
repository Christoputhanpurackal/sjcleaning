import React, { useState } from 'react'

export default function Logo({ className = 'w-12 h-12', alt = 'SJ Cleaning Service' }) {
  const [src, setSrc] = useState('/logo.png')

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={{ borderRadius: '9999px' }}
      loading="eager"
      onError={() => {
        if (src !== '/logo.svg') setSrc('/logo.svg')
      }}
    />
  )
}
