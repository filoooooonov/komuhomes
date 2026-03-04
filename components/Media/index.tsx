import React, { Fragment } from 'react'

import type { Props } from './types'

import { ImageMedia } from './ImageMedia'
import { VideoMedia } from './VideoMedia'

// Only pass serializable fields to Client Components (no functions e.g. from Payload upload config)
function sanitizeResource(
  resource: Props['resource'],
): Props['resource'] {
  if (resource == null || typeof resource !== 'object') {
    return resource
  }
  return {
    alt: resource.alt ?? null,
    url: resource.url ?? null,
    width: resource.width ?? null,
    height: resource.height ?? null,
    mimeType: resource.mimeType ?? null,
    filename: resource.filename ?? null,
  }
}

export const Media: React.FC<Props> = (props) => {
  const { className, htmlElement = 'div', resource } = props
  const sanitizedResource = sanitizeResource(resource)
  const isVideo =
    typeof sanitizedResource === 'object' &&
    sanitizedResource?.mimeType?.includes('video')
  const Tag = htmlElement || Fragment

  return (
    <Tag
      {...(htmlElement !== null
        ? {
            className,
          }
        : {})}
    >
      {isVideo ? (
        <VideoMedia {...props} resource={sanitizedResource} />
      ) : (
        <ImageMedia {...props} resource={sanitizedResource} />
      )}
    </Tag>
  )
}
