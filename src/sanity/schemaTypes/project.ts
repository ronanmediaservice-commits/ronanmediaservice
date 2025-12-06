import { defineField, defineType } from 'sanity'

export const project = defineType({
    name: 'project',
    title: 'Project',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Title',
            type: 'string',
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
        }),
        defineField({
            name: 'category',
            title: 'Category',
            type: 'string',
            options: {
                list: [
                    { title: 'Video Production', value: 'Video Production' },
                    { title: 'Brand Identity', value: 'Brand Identity' },
                    { title: 'Motion Graphics', value: 'Motion Graphics' },
                    { title: 'Photography', value: 'Photography' },
                    { title: 'Reels', value: 'Reels' },
                ]
            }
        }),
        defineField({
            name: 'mediaType',
            title: 'Media Type',
            type: 'string',
            options: {
                list: [
                    { title: 'Image', value: 'image' },
                    { title: 'Video', value: 'video' },
                ],
                layout: 'radio'
            },
            initialValue: 'image'
        }),
        defineField({
            name: 'mainImage',
            title: 'Main image',
            type: 'image',
            description: 'Used as the main display image or the thumbnail for the video.',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'video',
            title: 'Video File',
            type: 'file',
            options: {
                accept: 'video/*'
            },
            hidden: ({ document }) => document?.mediaType !== 'video'
        }),
    ],
})
