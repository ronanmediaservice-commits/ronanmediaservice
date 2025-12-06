import { defineQuery } from "next-sanity";

export const SERVICES_QUERY = defineQuery(`*[_type == "service"]{
  _id,
  title,
  slug,
  subtitle,
  description,
  mainImage,
  features,
  benefits
}`);

export const PROJECTS_QUERY = defineQuery(`*[_type == "project"]{
  _id,
  title,
  slug,
  category,
  mainImage,
  mediaType,
  "videoUrl": video.asset->url
}`);

export const FAQS_QUERY = defineQuery(`*[_type == "faq"]{
  _id,
  question,
  answer
}`);



export const SITE_SETTINGS_QUERY = defineQuery(`*[_type == "siteSettings"][0]{
  brandName,
  logo,
  siteTitle,
  siteDescription,
  favicon,
  phoneNumber,
  address,
  email,
  googleMapsEmbedUrl,
  socialLinks
}`);


