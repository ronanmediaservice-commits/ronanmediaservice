import { createImageUrlBuilder } from '@sanity/image-url'
import { dataset, projectId } from '../env'

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId: projectId || '', dataset: dataset || '' })

import { SanityImageSource } from "@sanity/image-url";

export const urlFor = (source: SanityImageSource) => {
    return builder.image(source)
}
