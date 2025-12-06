import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'siteSettings',
    title: 'Site Settings',
    type: 'document',
    fields: [
        defineField({
            name: 'brandName',
            title: 'Brand Name',
            type: 'string',
            description: 'The name of the brand to be displayed on the site.',
        }),
        defineField({
            name: 'logo',
            title: 'Logo',
            type: 'image',
            options: {
                hotspot: true,
            },
            fields: [
                {
                    name: 'alt',
                    type: 'string',
                    title: 'Alternative Text',
                }
            ]
        }),
        defineField({
            name: 'siteTitle',
            title: 'Site Title',
            type: 'string',
            description: 'The title of the website (displayed in browser tab).',
        }),
        defineField({
            name: 'siteDescription',
            title: 'Site Description',
            type: 'text',
            description: 'The description of the website for SEO.',
        }),
        defineField({
            name: 'favicon',
            title: 'Favicon',
            type: 'image',
            description: 'Upload a square image for the browser favicon.',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'phoneNumber',
            title: 'Phone Number',
            type: 'string',
            description: 'Contact phone number.',
        }),
        defineField({
            name: 'address',
            title: 'Address',
            type: 'string',
            description: 'Physical address or location.',
        }),
        defineField({
            name: 'email',
            title: 'Email Address',
            type: 'string',
            description: 'Contact email address.',
        }),
        defineField({
            name: 'googleMapsEmbedUrl',
            title: 'Google Maps Embed Code',
            type: 'text',
            rows: 3,
            description: 'Paste the full "Embed a map" code from Google Maps here (starts with <iframe...).',
        }),
        defineField({
            name: 'socialLinks',
            title: 'Social Media Links',
            type: 'object',
            fields: [
                defineField({ name: 'facebook', title: 'Facebook URL', type: 'url' }),
                defineField({ name: 'instagram', title: 'Instagram URL', type: 'url' }),
                defineField({ name: 'linkedin', title: 'LinkedIn URL', type: 'url' }),
                defineField({ name: 'youtube', title: 'YouTube URL', type: 'url' }),
            ]
        }),
    ],
})
