'use server'

import { apiVersion, dataset, projectId } from '@/sanity/env'

export async function submitContactForm(formData: FormData) {


    // Server-side only token
    const token = process.env.SANITY_API_TOKEN;

    if (!token) {
        console.error('Missing SANITY_API_TOKEN');
        return { success: false, message: 'Configuration error: Missing API Token' };
    }

    const firstName = formData.get('firstName') as string
    const lastName = formData.get('lastName') as string
    const email = formData.get('email') as string
    const subject = formData.get('subject') as string
    const message = formData.get('message') as string

    if (!firstName || !lastName || !email || !subject || !message) {
        return { success: false, message: 'All fields are required' }
    }

    const mutations = [
        {
            create: {
                _type: 'contact',
                firstName,
                lastName,
                email,
                subject,
                message,
                status: 'new',
            }
        }
    ];

    try {
        const response = await fetch(`https://${projectId}.api.sanity.io/v${apiVersion}/data/mutate/${dataset}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ mutations })
        });

        const result = await response.json();

        if (!response.ok) {
            console.error('Sanity API Error:', {
                status: response.status,
                statusText: response.statusText,
                result
            });

            // More specific error messages
            if (response.status === 401) {
                throw new Error('Authentication failed. Please check API token permissions.');
            }
            if (response.status === 403) {
                throw new Error('Permission denied. API token needs write access.');
            }

            throw new Error(result.message || result.error || `API Error: ${response.status}`);
        }

        return { success: true, message: 'Message sent successfully!' }
    } catch (error) {
        console.error('Error submitting contact form:', error)
        return { success: false, message: `Failed to send message: ${(error as Error).message}` }
    }
}
