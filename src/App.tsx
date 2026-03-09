import { useState, useEffect, useCallback } from 'react';

// Hero slideshow images with project info - Updated with provided images
const heroSlides = [
  {
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1771948542/061D946E-E7B1-46AF-B93F-9C2C43E3D967_i3pd06.jpg',
    category: 'COMMERCIAL DESIGN',
    title: 'UNIQLO',
    position: 'center',
  },
  {
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772046134/ad79dc9b-ec8f-419e-903e-9bfb49a10dce_jh4j0g.png',
    category: 'COMMERCIAL DESIGN',
    title: 'THE GARAGE',
    position: 'center',
  },
  {
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772046282/04676daa-b3e4-45b7-b5db-5fcf5f35a47e_j3ersd.png',
    category: 'COMMERCIAL DESIGN',
    title: 'REITMANS - TIME MATERNITY',
    position: 'top center', // Show top of image to display "Time Maternity" brand name
  },
  {
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772961573/perspective_ujdxec.jpg',
    category: 'RESIDENTIAL DESIGN',
    title: 'YUL HIGH END CONDOMINIUMS',
    position: 'center',
  },
  {
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772962320/1772962246723-019cccc8-6c8d-72dd-8272-d0ab83e5cba8_vzdozd.png',
    category: 'RESTAURANT DESIGN',
    title: "TIM HORTON'S",
    position: 'center',
  },
];

// Project data - Updated with new images and titles (4 projects) - Reordered
const projects = [
  {
    id: 1,
    title: 'UNIQLO CANADA',
    category: 'Commercial',
    subcategory: 'Retail',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1771948528/00F4FDAF-F84A-443F-A949-E627F142D372_ntjrwh.jpg',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1771948528/00F4FDAF-F84A-443F-A949-E627F142D372_ntjrwh.jpg',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1771948542/061D946E-E7B1-46AF-B93F-9C2C43E3D967_i3pd06.jpg',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1771948528/image00050_lblkgl.jpg',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1771948540/A5196C5F-5497-411E-8E8F-DFED5366E0EB_hssfh6.jpg',
    ],
    description: 'A flagship retail experience designed to embody the essence of minimalist Japanese aesthetics across multiple locations. Each UNIQLO store is crafted with clean architectural lines, high tech equipment, and thoughtful lighting to create an immersive shopping experience. The design philosophy emphasizes simplicity, functionality, and the brand\'s commitment to quality. Open floor plans, modular display systems, "phygital" technology, and warm wood accents establish a welcoming atmosphere that enhances the customer journey while showcasing the brand\'s apparel collections.',
    year: '2023-2025',
    location: 'Ottawa, ON / Toronto, ON / Fairview, ON / Bayshore, ON / Montreal, QC / Vancouver, BC',
    area: '800-1000 SQ.FT.',
    status: 'Completed',
  },
  {
    id: 2,
    title: 'YUL CONDOMINIUMS',
    category: 'Private Residential',
    subcategory: 'Residential',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772744111/3473edf9-6ceb-4a51-82dc-560a10049d36_no7urc.png',
    heroImage: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772111474/download_2_jabtig.jpg',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772111474/download_2_jabtig.jpg',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772743782/b7a78077-19ec-40ee-97a0-78c46c19d7b5_slna2k.png',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772743962/e70d8295-1629-4af8-ba0d-20b438fafecc_gajot8.png',
    ],
    description: 'YUL condominiums is a striking contemporary residence that celebrates the relationship between architecture and landscape. The design features floor-to-ceiling windows that frame panoramic views, creating a seamless connection between interior living spaces and the surrounding environment. Natural materials including exposed concrete, warm timber, and local stone create a palette that ages gracefully with time. High end Italian kitchens from Scavolini enhance timeless design and smart use of space.',
    year: '2016',
    location: 'Montreal, QC',
    area: 'Full high end apartment, phase 1 and phase 2',
    status: 'Completed',
  },
  {
    id: 3,
    title: "TIM HORTON'S",
    category: 'Restaurant',
    subcategory: 'Restaurant',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772138488/download_6_qt5aqe.jpg',
    heroImage: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772962320/1772962246723-019cccc8-6c8d-72dd-8272-d0ab83e5cba8_vzdozd.png',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772962320/1772962246723-019cccc8-6c8d-72dd-8272-d0ab83e5cba8_vzdozd.png',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772966026/1772965786556-019cccfe-7845-7db6-b056-c2a8da7815f6_vnuq3m.png',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772965605/1772965488583-019cccfa-1001-7d2f-a053-e18850d1c29d_yiqfi5.png',
    ],
    description: 'The series of Tim Horton\'s new concept transforms a former industrial space into a refined living environment. The design respects the grab and go concept while introducing simple contemporary elements that enhance comfort and functionality. Exposed brick walls, original timber beams, and polished concrete floors provide a textural backdrop for carefully curated furnishings and bespoke joinery.',
    year: '2013',
    location: 'Quebec Province',
    area: '2,500 sq.ft.',
    status: 'Completed',
  },
  {
    id: 4,
    title: 'UNIQLO - Silver Spring',
    category: 'Commercial',
    subcategory: 'Retail',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1771948540/A5196C5F-5497-411E-8E8F-DFED5366E0EB_hssfh6.jpg',
    heroImage: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1773072708/UNIQLO-_Silver_Spring_1_k97ssz.jpg',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1773072708/UNIQLO-_Silver_Spring_1_k97ssz.jpg',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1773074560/a4cddbcd-3615-4f6e-9910-7b272326a606_fo9afl.png',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1773073332/1773072808923-019cd35f-8b9b-723e-b9ac-cf9b953ff96c_fn3ysw.png',
    ],
    description: 'A flagship retail experience designed to embody the essence of minimalist Japanese aesthetics across multiple locations. Each UNIQLO store is crafted with clean architectural lines, high tech equipment, and thoughtful lighting to create an immersive shopping experience. The design philosophy emphasizes simplicity, functionality, and the brand\'s commitment to quality. Open floor plans, modular display systems, "phygital" technology, and warm wood accents establish a welcoming atmosphere that enhances the customer journey while showcasing the brand\'s apparel collections.',
    year: '2023-2025',
    location: 'Silver Spring, USA',
    area: '800-1000 SQ.FT.',
    status: 'Completed',
  },
];

// Private Residential Projects - All Montreal, Canada with years 2016-2018
const privateResidentialProjects = [
  {
    id: 101,
    title: 'YUL HIGH END RESIDENTIAL',
    category: 'Private Residential',
    location: 'Montreal, Canada',
    year: '2018',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772744111/3473edf9-6ceb-4a51-82dc-560a10049d36_no7urc.png',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772744111/3473edf9-6ceb-4a51-82dc-560a10049d36_no7urc.png',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772743782/b7a78077-19ec-40ee-97a0-78c46c19d7b5_slna2k.png',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772743962/e70d8295-1629-4af8-ba0d-20b438fafecc_gajot8.png',
    ],
  },
  {
    id: 102,
    title: 'YUL HIGH END RESIDENTIAL',
    category: 'Private Residential',
    location: 'Montreal, Canada',
    year: '2017',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772743782/b7a78077-19ec-40ee-97a0-78c46c19d7b5_slna2k.png',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772743782/b7a78077-19ec-40ee-97a0-78c46c19d7b5_slna2k.png',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772744111/3473edf9-6ceb-4a51-82dc-560a10049d36_no7urc.png',
    ],
  },
  {
    id: 103,
    title: 'YUL HIGH END RESIDENTIAL',
    category: 'Private Residential',
    location: 'Montreal, Canada',
    year: '2017',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772743962/e70d8295-1629-4af8-ba0d-20b438fafecc_gajot8.png',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772743962/e70d8295-1629-4af8-ba0d-20b438fafecc_gajot8.png',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772111474/download_1_nsrumh.jpg',
    ],
  },
  {
    id: 104,
    title: 'YUL HIGH END RESIDENTIAL',
    category: 'Private Residential',
    location: 'Montreal, Canada',
    year: '2016',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772111474/download_1_nsrumh.jpg',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772111474/download_1_nsrumh.jpg',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772111474/download_gifglp.jpg',
    ],
  },
  {
    id: 105,
    title: 'YUL HIGH END RESIDENTIAL',
    category: 'Private Residential',
    location: 'Montreal, Canada',
    year: '2016',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772111474/download_gifglp.jpg',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772111474/download_gifglp.jpg',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772111474/download_2_jabtig.jpg',
    ],
  },
  {
    id: 106,
    title: 'YUL HIGH END RESIDENTIAL',
    category: 'Private Residential',
    location: 'Montreal, Canada',
    year: '2018',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772111474/download_2_jabtig.jpg',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772111474/download_2_jabtig.jpg',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772744111/3473edf9-6ceb-4a51-82dc-560a10049d36_no7urc.png',
    ],
  },
];

// Property Development Projects - All Montreal, Canada with years 2023-2025, new images
const propertyDevelopmentProjects = [
  {
    id: 201,
    title: 'UNIQLO- Royal Mount',
    category: 'Property Development',
    location: 'Montreal, Canada',
    year: '2025',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1773076603/image21_r32yn3.jpg',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1773076603/image21_r32yn3.jpg',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1773076596/UNIQLO-_Royal_Mount_1_nthfpv.jpg',
    ],
  },
  {
    id: 202,
    title: 'UNIQLO- Royal Mount',
    category: 'Property Development',
    location: 'Montreal, Canada',
    year: '2024',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1773076596/UNIQLO-_Royal_Mount_1_nthfpv.jpg',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1773076596/UNIQLO-_Royal_Mount_1_nthfpv.jpg',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1773076604/image07_enui9b.jpg',
    ],
  },
  {
    id: 203,
    title: 'UNIQLO- Royal Mount',
    category: 'Property Development',
    location: 'Montreal, Canada',
    year: '2024',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1773076604/image07_enui9b.jpg',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1773076604/image07_enui9b.jpg',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1773076606/image21_1_rqz5du.jpg',
    ],
  },
  {
    id: 204,
    title: 'UNIQLO- Royal Mount',
    category: 'Property Development',
    location: 'Montreal, Canada',
    year: '2023',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1773076606/image21_1_rqz5du.jpg',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1773076606/image21_1_rqz5du.jpg',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772131973/a5a0cc1c-ba62-47bf-a511-a9e757266c2b_x9p5vb.png',
    ],
  },
  {
    id: 205,
    title: 'UNIQLO- Royal Mount',
    category: 'Property Development',
    location: 'Montreal, Canada',
    year: '2023',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772131973/a5a0cc1c-ba62-47bf-a511-a9e757266c2b_x9p5vb.png',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1772131973/a5a0cc1c-ba62-47bf-a511-a9e757266c2b_x9p5vb.png',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1773076966/Uniqlo-storefront2_1_qiq3mw.avif',
    ],
  },
  {
    id: 206,
    title: 'UNIQLO- Royal Mount',
    category: 'Property Development',
    location: 'Montreal, Canada',
    year: '2025',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1773076966/Uniqlo-storefront2_1_qiq3mw.avif',
    images: [
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1773076966/Uniqlo-storefront2_1_qiq3mw.avif',
      'https://res.cloudinary.com/drefcs4o2/image/upload/v1773076603/image21_r32yn3.jpg',
    ],
  },
];

// Testimonials data
const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Homeowner, Victoria Mansion',
    text: 'Bilgen transformed our vision into reality. Her attention to detail and understanding of space is unparalleled. Our home now feels like a sanctuary.',
  },
  {
    name: 'James Chen',
    role: 'CEO, Aurora Gallery',
    text: "Working with Drossel Design was an exceptional experience. Bilgen's creative vision and professional approach delivered a gallery space that exceeds all expectations.",
  },
  {
    name: 'Emma Thompson',
    role: 'Homeowner, Serenity House',
    text: 'The design process was seamless and enjoyable. Bilgen listened to our needs and created spaces that are both beautiful and functional for our family.',
  },
];

// Services data with updated images
const services = [
  {
    id: 'private-residential',
    title: 'Private Residential',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772744111/3473edf9-6ceb-4a51-82dc-560a10049d36_no7urc.png',
    description: 'Bespoke residential design for private homes, apartments, and estates. We create personalized living spaces that reflect your lifestyle and aspirations.',
    projectCategory: 'Private Residential',
  },
  {
    id: 'property-development',
    title: 'Property Development',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772131973/a5a0cc1c-ba62-47bf-a511-a9e757266c2b_x9p5vb.png',
    description: 'Strategic design solutions for property developers. From concept to completion, we help maximize value and create distinctive developments.',
    projectCategory: 'Property Development',
  },
  {
    id: 'how-we-work',
    title: 'How We Work',
    image: 'https://res.cloudinary.com/drefcs4o2/image/upload/v1772962824/1772962767554-019cccd0-7d9d-7e64-a848-085056305a31_gssocq.png',
    description: 'Our collaborative process ensures every project is thoughtfully planned and beautifully executed. Discover our approach to design excellence.',
    projectCategory: null,
  },
];

// Process steps for How We Work page
const processSteps = [
  {
    number: '01',
    title: 'Discovery & Understanding',
    description: 'Every project begins with deep listening. We immerse ourselves in understanding your vision, needs, and the unique context of your space.',
    bullets: [
      'Initial consultation and site visit',
      'Lifestyle and needs assessment',
      'Budget and timeline planning',
      'Project scope definition',
    ],
  },
  {
    number: '02',
    title: 'Concept Development',
    description: 'We translate insights into creative concepts, exploring possibilities and presenting options that align with your vision and goals.',
    bullets: [
      'Mood boards and visual direction',
      'Preliminary space planning',
      'Material and palette exploration',
      'Concept presentations',
    ],
  },
  {
    number: '03',
    title: 'Design Refinement',
    description: 'Through iterative collaboration, we refine every detail until the design perfectly reflects your aspirations and practical needs.',
    bullets: [
      'Detailed floor plans and elevations',
      'Material and finish selections',
      'Furniture and fixture specifications',
      'Lighting and technical planning',
    ],
  },
  {
    number: '04',
    title: 'Implementation & Delivery',
    description: 'We oversee every aspect of execution, ensuring the design vision is realized with precision, quality, and attention to detail.',
    bullets: [
      'Contractor coordination',
      'Quality assurance visits',
      'Installation oversight',
      'Final styling and reveal',
    ],
  },
];

// Design values
const designValues = [
  {
    title: 'Clarity',
    description: 'Design that communicates through simplicity. Every element has purpose and meaning.',
  },
  {
    title: 'Craft',
    description: 'Meticulous attention to detail and quality in materials, execution, and finish.',
  },
  {
    title: 'Context',
    description: 'Designs that respond to their environment, history, and the lives lived within them.',
  },
  {
    title: 'Collaboration',
    description: 'A partnership approach where your vision guides every decision we make together.',
  },
];

// Timeline data
const timelineItems = [
  {
    label: 'SMALL PROJECTS',
    duration: '2-4 Months',
    description: 'Single room renovations, furniture curation, and styling projects.',
  },
  {
    label: 'MEDIUM PROJECTS',
    duration: '4-8 Months',
    description: 'Full apartment redesigns, multiple room renovations, and small commercial spaces.',
  },
  {
    label: 'LARGE PROJECTS',
    duration: '8-18 Months',
    description: 'Complete home renovations, new construction interiors, and major commercial projects.',
  },
];

// Icons components
const PhoneIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const EmailIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

const LocationIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

// Navigation Component
function Navigation({ isScrolled, onNavigate, currentPage, setCurrentPage }: { 
  isScrolled: boolean; 
  onNavigate: (section: string) => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (item: string) => {
    if (item === 'designer' || item === 'services') {
      setCurrentPage(item);
    } else {
      if (currentPage !== 'home') {
        setCurrentPage('home');
        setTimeout(() => onNavigate(item.toLowerCase()), 100);
      } else {
        onNavigate(item.toLowerCase());
      }
    }
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex items-center justify-between">
        <button
          onClick={() => {
            setCurrentPage('home');
            onNavigate('hero');
          }}
          className="flex items-center"
        >
          <span 
            className={`text-base md:text-lg tracking-[0.2em] font-medium transition-all ${isScrolled ? 'text-neutral-900' : 'text-white'}`}
          >
            DROSSEL DESIGN
          </span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {['ABOUT', 'SERVICES', 'PROJECTS', 'DESIGNER', 'CONTACT'].map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item.toLowerCase())}
              className={`text-xs font-medium tracking-[0.15em] transition-colors hover:opacity-60 ${
                isScrolled ? 'text-neutral-700' : 'text-white/90'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5 ${
            isScrolled ? 'text-neutral-900' : 'text-white'
          }`}
        >
          <span className={`w-5 h-0.5 bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-5 h-0.5 bg-current transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-5 h-0.5 bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu - Transparent background */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-96' : 'max-h-0'
        } ${isScrolled ? 'bg-white' : 'bg-transparent'}`}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {['ABOUT', 'SERVICES', 'PROJECTS', 'DESIGNER', 'CONTACT'].map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item.toLowerCase())}
              className={`text-xs font-medium tracking-[0.15em] text-left py-2 ${
                isScrolled ? 'text-neutral-700' : 'text-white'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

// Hero Section with Slideshow
function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(false);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        setIsAnimating(true);
      }, 300);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Slideshow Images */}
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
            style={{ objectPosition: slide.position || 'center' }}
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
      ))}

      {/* Project Info - Bottom Left at the base */}
      <div className="absolute bottom-8 md:bottom-12 left-6 md:left-12 z-10">
        <div className={`transition-all duration-500 ${isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <span className="text-white/80 text-xs md:text-sm tracking-[0.25em] uppercase mb-2 block">
            {heroSlides[currentSlide].category}
          </span>
          <h2 className="text-white text-2xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
            {heroSlides[currentSlide].title}
          </h2>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-2">
        <span className="text-white/60 text-xs tracking-widest rotate-90 origin-center translate-x-6">
          SCROLL
        </span>
        <div className="w-px h-12 bg-white/30 mt-8" />
      </div>
    </section>
  );
}

// Redesigned About Section - Editorial, typography-focused
function AboutSection({ setCurrentPage }: { setCurrentPage: (page: string) => void }) {
  return (
    <section id="about" className="py-20 md:py-28 lg:py-36 px-6 md:px-12 bg-neutral-50">
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Label */}
        <span 
          className="text-xs tracking-[0.3em] uppercase mb-10 block"
          style={{ color: '#a08060' }}
        >
          ABOUT US
        </span>

        {/* Main Headline */}
        <h2 
          className="text-4xl md:text-5xl lg:text-6xl font-light text-neutral-800 tracking-tight mb-16 leading-tight"
          style={{ fontFamily: 'Georgia, Times, serif' }}
        >
          Creating timeless spaces with<br />
          clarity and intention
        </h2>

        {/* Paragraph Block */}
        <div className="max-w-2xl mx-auto space-y-6 text-neutral-500 leading-relaxed text-lg mb-16">
          <p>
            Drossel Design is an architecture and interior design studio focused on creating 
            timeless, functional, and context-driven spaces. Our work balances aesthetics, 
            usability, and detail to deliver refined environments with lasting value.
          </p>
          <p>
            We believe that thoughtful design has the power to enhance daily life and create 
            meaningful connections between people and their surroundings. Every space we create 
            tells a story of precision, comfort, and enduring beauty.
          </p>
        </div>

        {/* Divider Line */}
        <div className="w-20 h-px bg-neutral-300 mx-auto mb-16" />

        {/* Statistics Row */}
        <div className="flex justify-center items-start gap-16 md:gap-24 mb-16">
          <div className="text-center">
            <span className="text-4xl md:text-5xl font-light text-neutral-800 block mb-2">15</span>
            <span className="text-xs tracking-[0.2em] text-neutral-400 uppercase">YEARS</span>
          </div>
          <div className="text-center">
            <span className="text-4xl md:text-5xl font-light text-neutral-800 block mb-2">120+</span>
            <span className="text-xs tracking-[0.2em] text-neutral-400 uppercase">PROJECTS</span>
          </div>
        </div>

        {/* Call-to-Action Link */}
        <button
          onClick={() => setCurrentPage('designer')}
          className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase transition-opacity hover:opacity-60"
          style={{ color: '#a08060' }}
        >
          MEET THE DESIGNER
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}

// Our Services Section - 3 Column Grid (Editorial Layout)
function OurServicesSection({ setCurrentPage }: { setCurrentPage: (page: string) => void }) {
  return (
    <section className="py-20 md:py-28 lg:py-36 px-6 md:px-12 bg-[#f9f8f6]">
      <div className="max-w-6xl mx-auto">
        {/* Section Label */}
        <div className="text-center mb-16">
          <span 
            className="text-xs tracking-[0.3em] uppercase mb-8 block font-light"
            style={{ color: '#a08060' }}
          >
            OUR SERVICES
          </span>

          {/* Section Title */}
          <h2 
            className="text-4xl md:text-5xl font-light text-neutral-700 tracking-tight"
            style={{ fontFamily: 'Georgia, Times, serif' }}
          >
            Explore Our Expertise
          </h2>
        </div>

        {/* 3 Column Grid */}
        <div className="grid md:grid-cols-3 gap-10 md:gap-12 lg:gap-16">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => {
                if (service.projectCategory) {
                  setCurrentPage(`category-${service.id}`);
                } else {
                  setCurrentPage(`service-${service.id}`);
                }
              }}
              className="group text-center cursor-pointer"
            >
              {/* Image Card - Portrait orientation */}
              <div className="aspect-[4/5] overflow-hidden mb-6">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              
              {/* Label */}
              <h3 
                className="text-sm tracking-[0.15em] uppercase transition-colors group-hover:opacity-70"
                style={{ color: '#8a7060', fontFamily: 'Georgia, Times, serif' }}
              >
                {service.title}
              </h3>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// Projects Section - 4 projects
function ProjectsSection({ onProjectClick }: { onProjectClick: (project: ProjectWithMeta) => void }) {
  return (
    <section id="projects" className="py-24 md:py-32 lg:py-40 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <span className="text-xs tracking-[0.3em] text-neutral-400 uppercase mb-6 block">
            Selected Work
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-neutral-900 tracking-tight mb-6">
            Projects
          </h2>
          <p className="text-neutral-600 max-w-xl">
            Selected architectural and interior design projects.
          </p>
        </div>

        {/* Projects Grid - 4 projects */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => onProjectClick(project)}
              className="group text-left"
            >
              <div className="aspect-[4/3] overflow-hidden mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <span className="text-xs tracking-[0.2em] text-neutral-400 uppercase mb-2 block">
                {project.category}
              </span>
              <h3 className="text-xl md:text-2xl font-medium text-neutral-900 tracking-tight group-hover:text-neutral-600 transition-colors">
                {project.title}
              </h3>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// Philosophy & Process Section - Editorial minimalist layout
function PhilosophySection() {
  const processStepsMain = [
    {
      number: '01',
      title: 'Listen',
      description: 'Understanding your vision, needs, and the unique context of the project.',
    },
    {
      number: '02',
      title: 'Explore',
      description: 'Researching possibilities, materials, and creative directions that align with your goals.',
    },
    {
      number: '03',
      title: 'Design',
      description: 'Crafting thoughtful solutions that balance aesthetics, function, and meaning.',
    },
    {
      number: '04',
      title: 'Realize',
      description: 'Bringing the vision to life with precision, quality, and attention to every detail.',
    },
  ];

  return (
    <section id="philosophy" className="py-24 md:py-32 lg:py-40 px-6 md:px-12 bg-[#FAFAFA]">
      <div className="max-w-[1100px] mx-auto">
        {/* Philosophy Section */}
        <div className="max-w-3xl">
          {/* Section Label */}
          <span 
            className="text-[11px] tracking-[0.3em] uppercase mb-6 block"
            style={{ color: '#BDBDBD' }}
          >
            PHILOSOPHY
          </span>
          
          {/* Main Headline - Two lines */}
          <h2 
            className="text-4xl md:text-5xl lg:text-[56px] text-[#1A1A1A] tracking-tight mb-12 leading-[1.15]"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
          >
            We believe good design is quiet, intentional,<br />
            and enduring.
          </h2>
          
          {/* Supporting Paragraph */}
          <p 
            className="text-base md:text-lg leading-relaxed max-w-[650px]"
            style={{ color: '#666666' }}
          >
            Our design is the thoughtful shaping of human experience, where social insight and architectural precision come together to create spaces that influence behavior, evoke emotion, and foster meaningful connection.
          </p>
        </div>

        {/* Divider Line */}
        <div 
          className="w-full h-px my-16 md:my-20"
          style={{ backgroundColor: '#EAEAEA' }}
        />

        {/* Process Section */}
        <div>
          {/* Process Label */}
          <span 
            className="text-[11px] tracking-[0.3em] uppercase mb-12 md:mb-16 block"
            style={{ color: '#BDBDBD' }}
          >
            PROCESS
          </span>

          {/* Process Grid - 4 Columns */}
          <div className="grid md:grid-cols-4 gap-8 md:gap-12 lg:gap-16">
            {processStepsMain.map((step) => (
              <div key={step.number}>
                {/* Step Number */}
                <span 
                  className="text-3xl md:text-4xl block mb-4"
                  style={{ color: '#BDBDBD', fontWeight: 300, fontFamily: 'Inter, sans-serif' }}
                >
                  {step.number}
                </span>
                
                {/* Step Title */}
                <h3 
                  className="text-lg md:text-xl mb-3"
                  style={{ color: '#1A1A1A', fontWeight: 500 }}
                >
                  {step.title}
                </h3>
                
                {/* Step Description */}
                <p 
                  className="text-sm leading-relaxed"
                  style={{ color: '#666666' }}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Contact Section - Fully functional email delivery system
function ContactSection() {
  const [formState, setFormState] = useState({ 
    name: '', 
    email: '', 
    subject: '',
    message: '' 
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [honeypot, setHoneypot] = useState('');

  // Web3Forms access key - free email API service
  const WEB3FORMS_KEY = 'f3763af7-12ed-4f34-a11b-9428becea8ea';
  const businessEmail = 'sag.bilgen@gmail.com';

  // Email validation
  const isValidEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Honeypot check for spam protection
    if (honeypot) {
      console.log('Bot detected');
      return;
    }

    // Validation
    if (!formState.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!formState.email.trim() || !isValidEmail(formState.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!formState.message.trim()) {
      setError('Please enter your message.');
      return;
    }

    setIsSubmitting(true);

    // Get current timestamp
    const timestamp = new Date().toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    });

    // Prepare form data for Web3Forms API
    const formData = {
      access_key: WEB3FORMS_KEY,
      subject: `New Website Contact Message – ${formState.name}`,
      from_name: 'Drossel Design Website',
      to: businessEmail,
      name: formState.name,
      email: formState.email,
      message: `
--------------------------------
New message received from the website contact form.

Name: ${formState.name}
Email: ${formState.email}
Subject: ${formState.subject || 'General Inquiry'}

Message:
${formState.message}

Submitted At:
${timestamp}
--------------------------------
      `,
      redirect: false,
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setFormState({ name: '', email: '', subject: '', message: '' });
      } else {
        // Fallback to mailto if API fails
        const emailSubject = `New Website Contact Message – ${formState.name}`;
        const emailBody = `
--------------------------------
New message received from the website contact form.

Name: ${formState.name}
Email: ${formState.email}
Subject: ${formState.subject || 'General Inquiry'}

Message:
${formState.message}

Submitted At:
${timestamp}
--------------------------------
        `;
        
        window.location.href = `mailto:${businessEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
        setSubmitted(true);
      }
    } catch (err) {
      // Fallback to mailto on error
      const emailSubject = `New Website Contact Message – ${formState.name}`;
      const emailBody = `
--------------------------------
New message received from the website contact form.

Name: ${formState.name}
Email: ${formState.email}
Subject: ${formState.subject || 'General Inquiry'}

Message:
${formState.message}

Submitted At:
${timestamp}
--------------------------------
      `;
      
      window.location.href = `mailto:${businessEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      setSubmitted(true);
    }

    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-24 md:py-32 lg:py-40 px-6 md:px-12 bg-neutral-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] text-neutral-500 uppercase mb-6 block">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white tracking-tight mb-6">
            Contact
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto">
            For project inquiries, collaborations, or general questions, please get in touch.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Form */}
          <div>
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-white text-xl mb-4">Thank you. Your message has been sent successfully.</p>
                <p className="text-neutral-400 mb-2">We appreciate you reaching out to Drossel Design.</p>
                <p className="text-neutral-500 text-sm">We'll get back to you within 24-48 hours.</p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="mt-8 text-neutral-400 text-sm tracking-[0.15em] uppercase hover:text-white transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Honeypot field - hidden for spam protection */}
                <input
                  type="text"
                  name="honeypot"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />
                
                {/* Error Message */}
                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded text-sm">
                    {error}
                  </div>
                )}
                
                <div>
                  <label className="text-xs tracking-[0.2em] text-neutral-500 uppercase mb-3 block">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-transparent border-b border-neutral-700 text-white py-3 focus:outline-none focus:border-neutral-400 transition-colors placeholder:text-neutral-600"
                  />
                </div>
                <div>
                  <label className="text-xs tracking-[0.2em] text-neutral-500 uppercase mb-3 block">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="your.email@example.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-transparent border-b border-neutral-700 text-white py-3 focus:outline-none focus:border-neutral-400 transition-colors placeholder:text-neutral-600"
                  />
                </div>
                <div>
                  <label className="text-xs tracking-[0.2em] text-neutral-500 uppercase mb-3 block">
                    Subject <span className="text-neutral-600">(optional)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Project inquiry, collaboration, general question..."
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full bg-transparent border-b border-neutral-700 text-white py-3 focus:outline-none focus:border-neutral-400 transition-colors placeholder:text-neutral-600"
                  />
                </div>
                <div>
                  <label className="text-xs tracking-[0.2em] text-neutral-500 uppercase mb-3 block">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us about your project, your vision, and how we can help..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-transparent border-b border-neutral-700 text-white py-3 focus:outline-none focus:border-neutral-400 transition-colors resize-none placeholder:text-neutral-600"
                  />
                </div>
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="text-white text-sm tracking-[0.2em] uppercase border border-neutral-600 px-12 py-4 hover:bg-white hover:text-neutral-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                  <p className="text-neutral-600 text-xs mt-4">
                    Your message will be sent directly to our team. We typically respond within 24 hours.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-white text-lg font-medium mb-6">Bilgen Sag</h3>
              <p className="text-neutral-400 text-sm mb-8">Principal Designer & Founder</p>
            </div>

            <div className="space-y-5">
              <a 
                href="tel:+15145505138" 
                className="flex items-center gap-4 text-neutral-400 hover:text-white transition-colors group"
              >
                <span className="text-neutral-500 group-hover:text-white transition-colors">
                  <PhoneIcon />
                </span>
                <span>+1 (514) 550 5138</span>
              </a>

              <a 
                href="https://wa.me/15145505138" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-neutral-400 hover:text-white transition-colors group"
              >
                <span className="text-neutral-500 group-hover:text-white transition-colors">
                  <WhatsAppIcon />
                </span>
                <span>+1 (514) 550 5138</span>
              </a>

              <a 
                href="mailto:sag.bilgen@gmail.com" 
                className="flex items-center gap-4 text-neutral-400 hover:text-white transition-colors group"
              >
                <span className="text-neutral-500 group-hover:text-white transition-colors">
                  <EmailIcon />
                </span>
                <span>sag.bilgen@gmail.com</span>
              </a>

              <a 
                href="https://www.linkedin.com/in/bilgen-sag" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-neutral-400 hover:text-white transition-colors group"
              >
                <span className="text-neutral-500 group-hover:text-white transition-colors">
                  <LinkedInIcon />
                </span>
                <span>Bilgen Sag</span>
              </a>

              <a 
                href="https://www.instagram.com/sag.bilgen?igsh=cHBjcmNyaDdqNGk4" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-neutral-400 hover:text-white transition-colors group"
              >
                <span className="text-neutral-500 group-hover:text-white transition-colors">
                  <InstagramIcon />
                </span>
                <span>@sag.bilgen</span>
              </a>

              <div className="flex items-center gap-4 text-neutral-400">
                <span className="text-neutral-500">
                  <LocationIcon />
                </span>
                <span>Montreal, Canada</span>
              </div>
            </div>

            {/* Quick Contact Note */}
            <div className="pt-8 mt-8 border-t border-neutral-800">
              <p className="text-neutral-500 text-sm leading-relaxed">
                Prefer to reach out directly? Send us a message on WhatsApp for the fastest response, 
                or email us anytime. We typically respond within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Services Page with category-based navigation - "View Our Work" goes to Projects
function ServicesPage({ setCurrentPage, navigateToProjects }: { setCurrentPage: (page: string) => void; navigateToProjects: () => void }) {
  return (
    <div className="min-h-screen bg-[#f9f8f6]">
      {/* Content */}
      <div className="pt-32 pb-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <span 
              className="text-xs tracking-[0.3em] uppercase mb-8 block font-light"
              style={{ color: '#a08060' }}
            >
              OUR SERVICES
            </span>
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl font-light text-neutral-700 tracking-tight mb-6" 
              style={{ fontFamily: 'Georgia, Times, serif' }}
            >
              Explore Our Expertise
            </h1>
            <p className="text-neutral-500 max-w-2xl mx-auto text-lg">
              We offer comprehensive design services for discerning clients who value quality, craftsmanship, and timeless aesthetics.
            </p>
          </div>

          {/* Services Grid - 3 Column */}
          <div className="grid md:grid-cols-3 gap-10 md:gap-12 lg:gap-16">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => {
                  if (service.projectCategory) {
                    setCurrentPage(`category-${service.id}`);
                  } else {
                    setCurrentPage(`service-${service.id}`);
                  }
                }}
                className="group text-center cursor-pointer"
              >
                {/* Image Card */}
                <div className="aspect-[4/5] overflow-hidden mb-6">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                
                {/* Label */}
                <h3 
                  className="text-sm tracking-[0.15em] uppercase transition-colors group-hover:opacity-70"
                  style={{ color: '#8a7060', fontFamily: 'Georgia, Times, serif' }}
                >
                  {service.title}
                </h3>
              </button>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-32 text-center max-w-3xl mx-auto">
            <p className="text-neutral-500 text-lg leading-relaxed mb-10">
              Every project begins with a conversation. We take the time to understand your vision, 
              needs, and aspirations before crafting a design that is uniquely yours.
            </p>
            <button
              onClick={navigateToProjects}
              className="text-neutral-700 text-sm tracking-[0.2em] uppercase border border-neutral-400 px-10 py-4 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all duration-300"
            >
              View Our Work
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Category Projects Page with Fullscreen Gallery Viewer
function CategoryProjectsPage({ categoryId, setCurrentPage }: { 
  categoryId: string; 
  setCurrentPage: (page: string) => void;
}) {
  const [selectedProject, setSelectedProject] = useState<typeof privateResidentialProjects[0] | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const service = services.find(s => s.id === categoryId);
  
  // Use category-specific projects
  const categoryProjects = categoryId === 'private-residential' 
    ? privateResidentialProjects
    : categoryId === 'property-development'
    ? propertyDevelopmentProjects
    : [];
  
  if (!service) return null;

  // Get category-specific title and description
  const categoryContent = {
    'private-residential': {
      label: 'PRIVATE RESIDENTIAL',
      title: 'Homes Designed\nfor Living',
      description: 'scavolini', // Special flag to use JSX with italic Scavolini
    },
    'property-development': {
      label: 'PROPERTY DEVELOPMENT',
      title: 'Spaces Built\nfor Growth',
      description: 'Strategic design solutions for property developers. From concept to completion, we help maximize value and create distinctive developments that stand the test of time.',
    },
  };

  const content = categoryContent[categoryId as keyof typeof categoryContent] || {
    label: service.title.toUpperCase(),
    title: service.title,
    description: service.description,
  };

  // Keyboard navigation for gallery
  useEffect(() => {
    if (!selectedProject) return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setCurrentImageIndex(prev => prev > 0 ? prev - 1 : selectedProject.images.length - 1);
      } else if (e.key === 'ArrowRight') {
        setCurrentImageIndex(prev => prev < selectedProject.images.length - 1 ? prev + 1 : 0);
      } else if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [selectedProject]);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-neutral-100">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          {/* Back Button */}
          <button
            onClick={() => setCurrentPage('services')}
            className="flex items-center gap-2 text-neutral-400 text-sm hover:text-neutral-700 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          
          {/* DROSSEL DESIGN - Top Right Corner */}
          <button
            onClick={() => setCurrentPage('home')}
            className="text-sm md:text-base tracking-[0.2em] font-medium text-neutral-800 hover:text-neutral-600 transition-colors"
          >
            DROSSEL DESIGN
          </button>
        </div>
      </div>

      {/* Section Header */}
      <div className="pt-32 pb-16 md:pt-40 md:pb-20 px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto">
          {/* Category Label */}
          <span className="text-xs tracking-[0.3em] text-neutral-400 uppercase mb-8 block">
            {content.label}
          </span>
          
          {/* Main Title - Large, light weight */}
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-light text-neutral-800 tracking-tight mb-10 leading-tight"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
          >
            {content.title.split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i < content.title.split('\n').length - 1 && <br />}
              </span>
            ))}
          </h1>
          
          {/* Description Paragraph */}
          <p className="text-neutral-500 text-lg max-w-xl leading-relaxed">
            {content.description === 'scavolini' ? (
              <>Our residential projects focus on creating spaces that reflect the unique lifestyle and aspirations of each client. With the partnership of <em className="italic">Scavolini</em> every condo is carefully designed to tell an authentic story of consideration, craftsmanship, and timeless design.</>
            ) : (
              content.description
            )}
          </p>
        </div>
      </div>

      {/* Portfolio Grid - 2 columns, 3 rows */}
      <div className="px-6 md:px-12 pb-24 md:pb-32">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid md:grid-cols-2 gap-x-10 md:gap-x-14 lg:gap-x-16 gap-y-16 md:gap-y-20">
            {categoryProjects.map((project) => (
              <button
                key={project.id}
                onClick={() => {
                  setSelectedProject(project);
                  setCurrentImageIndex(0);
                }}
                className="group text-left"
              >
                {/* Project Image - Landscape, large */}
                <div className="aspect-[3/2] overflow-hidden mb-5">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                
                {/* Project Title */}
                <h3 className="text-lg md:text-xl font-normal text-neutral-800 tracking-tight mb-2 group-hover:text-neutral-500 transition-colors">
                  {project.title}
                </h3>
                
                {/* Metadata Row - Location left, Year right */}
                <div className="flex justify-between items-center">
                  <span className="text-sm text-neutral-400">
                    {project.location}
                  </span>
                  <span className="text-sm text-neutral-400">
                    {project.year}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Call-to-Action Footer Section */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-neutral-900">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-white tracking-tight mb-6">
            Start Your Project
          </h2>
          <p className="text-neutral-400 mb-10 text-lg">
            Ready to create your dream space?<br />
            Let's discuss your vision.
          </p>
          <button
            onClick={() => {
              setCurrentPage('home');
              setTimeout(() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }, 100);
            }}
            className="text-white text-sm tracking-[0.2em] uppercase border border-white/50 px-12 py-4 hover:bg-white hover:text-neutral-900 transition-all duration-300"
          >
            Get in Touch
          </button>
        </div>
      </section>

      {/* Fullscreen Gallery Viewer */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] bg-black">
          {/* Project Info - Top Left */}
          <div className="absolute top-6 left-6 md:top-8 md:left-12 z-10">
            <span className="text-xs tracking-[0.2em] text-neutral-500 uppercase block mb-2">
              {selectedProject.location} · {selectedProject.year}
            </span>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-light text-white tracking-tight">
              {selectedProject.title}
            </h2>
          </div>

          {/* Close Button - Top Right */}
          <button
            onClick={() => setSelectedProject(null)}
            className="absolute top-6 right-6 md:top-8 md:right-12 z-10 text-white hover:text-neutral-400 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Main Image Container */}
          <div className="absolute inset-0 flex items-center justify-center p-16 md:p-24">
            <img
              src={selectedProject.images[currentImageIndex]}
              alt={`${selectedProject.title} - Image ${currentImageIndex + 1}`}
              className="max-w-full max-h-full object-contain"
              style={{ maxWidth: '900px', maxHeight: '80vh' }}
            />
          </div>

          {/* Navigation Arrows */}
          {selectedProject.images.length > 1 && (
            <>
              {/* Left Arrow */}
              <button
                onClick={() => setCurrentImageIndex(prev => prev > 0 ? prev - 1 : selectedProject.images.length - 1)}
                className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Right Arrow */}
              <button
                onClick={() => setCurrentImageIndex(prev => prev < selectedProject.images.length - 1 ? prev + 1 : 0)}
                className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          {/* Image Counter - Bottom Left */}
          <div className="absolute bottom-6 left-6 md:bottom-8 md:left-12 text-neutral-500 text-sm">
            {currentImageIndex + 1} / {selectedProject.images.length}
          </div>

          {/* Navigation Hint - Bottom Right */}
          <div className="absolute bottom-6 right-6 md:bottom-8 md:right-12 text-neutral-500 text-sm hidden md:block">
            Use ← → to navigate
          </div>
        </div>
      )}
    </div>
  );
}

// How We Work Page - Process/Methodology page
function HowWeWorkPage({ setCurrentPage }: { setCurrentPage: (page: string) => void }) {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-neutral-100">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          {/* Back Button */}
          <button
            onClick={() => setCurrentPage('services')}
            className="flex items-center gap-2 text-neutral-400 text-sm hover:text-neutral-700 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          
          {/* DROSSEL DESIGN - Top Right Corner */}
          <button
            onClick={() => setCurrentPage('home')}
            className="text-sm md:text-base tracking-[0.2em] font-medium text-neutral-800 hover:text-neutral-600 transition-colors"
          >
            DROSSEL DESIGN
          </button>
        </div>
      </div>

      {/* Page Header */}
      <div className="pt-32 pb-16 md:pt-40 md:pb-20 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto">
          {/* Section Label */}
          <span className="text-xs tracking-[0.3em] text-neutral-400 uppercase mb-8 block">
            OUR PROCESS
          </span>
          
          {/* Main Title */}
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-light text-neutral-800 tracking-tight mb-10"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}
          >
            How We Work
          </h1>
          
          {/* Description */}
          <p className="text-neutral-500 text-lg max-w-xl leading-relaxed">
            Our collaborative process ensures every project is thoughtfully planned and beautifully 
            executed. We believe great design emerges from deep understanding and careful attention 
            to every detail.
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-[1100px] mx-auto px-6 md:px-12">
        <div className="w-full h-px bg-neutral-200" />
      </div>

      {/* Process Steps */}
      <div className="py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-[1100px] mx-auto">
          <div className="space-y-24 md:space-y-32">
            {processSteps.map((step) => (
              <div key={step.number} className="grid md:grid-cols-[1fr_3fr] gap-8 md:gap-16">
                {/* Step Number */}
                <div>
                  <span 
                    className="text-7xl md:text-8xl lg:text-9xl font-light text-neutral-200"
                    style={{ fontFamily: 'Inter, sans-serif' }}
                  >
                    {step.number}
                  </span>
                </div>
                
                {/* Step Content */}
                <div className="pt-4">
                  {/* Step Title */}
                  <h2 className="text-xl md:text-2xl font-medium text-neutral-900 mb-6 tracking-tight">
                    {step.title}
                  </h2>
                  
                  {/* Step Description */}
                  <p className="text-neutral-500 leading-relaxed mb-8 max-w-xl">
                    {step.description}
                  </p>
                  
                  {/* Bullet List */}
                  <ul className="space-y-3">
                    {step.bullets.map((bullet, index) => (
                      <li key={index} className="flex items-start gap-3 text-neutral-600 text-sm">
                        <span className="w-1 h-1 bg-neutral-400 rounded-full mt-2 flex-shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Philosophy Section - Warm background */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-[#f5f3f0]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 
            className="text-2xl md:text-3xl font-light text-neutral-800 mb-10 tracking-tight"
            style={{ fontFamily: 'Georgia, Times, serif' }}
          >
            Our Philosophy
          </h2>
          <blockquote className="text-xl md:text-2xl text-neutral-600 font-light leading-relaxed italic mb-8">
            "We believe that great design emerges from restraint, not excess. Every element 
            should earn its place through function and meaning, creating spaces that feel 
            inevitable and timeless."
          </blockquote>
          <span className="text-neutral-400 text-sm tracking-[0.2em]">— BILGEN SAG</span>
        </div>
      </section>

      {/* What We Believe - 4 Column Values */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-white">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-neutral-800 mb-16 text-center tracking-tight">
            What We Believe
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8 md:gap-12">
            {designValues.map((value) => (
              <div key={value.title} className="text-center md:text-left">
                <h3 className="text-lg font-medium text-neutral-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section - Dark background */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-neutral-900">
        <div className="max-w-[1100px] mx-auto">
          <h2 className="text-2xl md:text-3xl font-light text-white mb-16 text-center tracking-tight">
            Typical Timeline
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {timelineItems.map((item) => (
              <div 
                key={item.label}
                className="border border-neutral-700 p-8 text-center hover:border-neutral-500 transition-colors"
              >
                <span className="text-xs tracking-[0.2em] text-neutral-500 uppercase block mb-4">
                  {item.label}
                </span>
                <span className="text-3xl md:text-4xl font-light text-white block mb-4">
                  {item.duration}
                </span>
                <p className="text-neutral-500 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call-to-Action Section - Light background */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-[#f9f8f6]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-light text-neutral-800 mb-6 tracking-tight">
            Ready to Begin?
          </h2>
          <p className="text-neutral-500 mb-10 text-lg leading-relaxed">
            Every project starts with a conversation.<br />
            Tell us about your space and vision.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="mailto:sag.bilgen@gmail.com"
              className="text-neutral-900 text-sm tracking-[0.2em] uppercase border border-neutral-900 px-10 py-4 hover:bg-neutral-900 hover:text-white transition-all duration-300"
            >
              Email Us
            </a>
            <a 
              href="tel:+15145505138"
              className="text-neutral-500 text-sm tracking-[0.2em] uppercase px-10 py-4 hover:text-neutral-900 transition-all duration-300"
            >
              +1 (514) 550 5138
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// Designer Page - High-end portfolio with modular storytelling structure
function DesignerPage({ setCurrentPage }: { setCurrentPage: (page: string) => void }) {
  return (
    <div className="bg-white">
      {/* 1. Hero Section - Full-screen (100vh) with background image and dark gradient overlay */}
      <section 
        className="relative w-full"
        style={{
          height: '100vh',
          backgroundImage: `linear-gradient(rgba(0,0,0,0.40), rgba(0,0,0,0.38)), url('https://res.cloudinary.com/drefcs4o2/image/upload/f_auto,q_auto/v1772300070/e70e7b04-ae49-4126-93be-2214d392308b_edv8h2.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >


        {/* Primary Text Block - Bottom Left Area (positioned lower, 6% from bottom) */}
        <div 
          className="absolute left-0 px-6 md:px-[8%] lg:px-[10%]"
          style={{ 
            bottom: '6%',
            maxWidth: '700px' 
          }}
        >
          {/* 1. Role Label - Small uppercase, wide letter spacing, single line */}
          <span 
            className="text-[10px] md:text-xs tracking-[0.30em] uppercase block mb-6 whitespace-nowrap"
            style={{ color: 'rgba(255,255,255,0.70)', fontWeight: 300 }}
          >
            Founder & Principal Designer
          </span>
          
          {/* 2. Main Title - Bilgen Sag (Very large, dominant visual element, single line) */}
          <h1 
            className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white tracking-tight mb-6 whitespace-nowrap"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, lineHeight: 1.1 }}
          >
            Bilgen Sag
          </h1>
          
          {/* 3. Subtitle - Medium font, single line */}
          <p 
            className="text-base md:text-lg lg:text-xl mb-10 whitespace-nowrap"
            style={{ color: 'rgba(255,255,255,0.80)', fontWeight: 400 }}
          >
            Architect & Interior Designer
          </p>
          
          {/* 4. Experience Row - Horizontal, single line, wide spacing */}
          <div className="flex items-center gap-8 md:gap-12 lg:gap-16 mb-6">
            {/* First item with underline */}
            <div className="relative">
              <span 
                className="text-[11px] md:text-xs tracking-wide whitespace-nowrap"
                style={{ color: 'rgba(255,255,255,0.70)' }}
              >
                10+ Years Experience
              </span>
              {/* Decorative underline - gradient from thick/opaque to thin/transparent */}
              <div 
                className="absolute left-0 bottom-[-8px] h-[2px] w-full"
                style={{ 
                  background: 'linear-gradient(to right, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 100%)'
                }}
              />
            </div>
            <span 
              className="text-[11px] md:text-xs tracking-wide whitespace-nowrap"
              style={{ color: 'rgba(255,255,255,0.70)' }}
            >
              250+ Projects
            </span>
            <span 
              className="text-[11px] md:text-xs tracking-wide whitespace-nowrap"
              style={{ color: 'rgba(255,255,255,0.70)' }}
            >
              Award Winning
            </span>
          </div>
        </div>

        {/* Right Side Scroll Indicator - Vertical text with line below, mid-height */}
        <div className="absolute right-6 md:right-10 lg:right-[6%] top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center">
          <span 
            className="text-[10px] tracking-[0.25em] uppercase mb-4"
            style={{ 
              color: 'rgba(255,255,255,0.70)', 
              writingMode: 'vertical-rl',
              textOrientation: 'mixed'
            }}
          >
            SCROLL
          </span>
          <div 
            className="w-px h-16"
            style={{ backgroundColor: 'rgba(255,255,255,0.30)' }}
          />
        </div>
      </section>

      {/* 2. Introduction / About Section - Light gray background (#F4F4F4) */}
      <section className="py-24 md:py-32 lg:py-40 px-6 md:px-12" style={{ backgroundColor: '#F4F4F4' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
            {/* Left Column - Portrait Image */}
            <div>
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src="https://res.cloudinary.com/drefcs4o2/image/upload/f_auto,q_auto/v1772044671/enhanced_image_g7dah8.png"
                  alt="Bilgen Sag - Principal Designer"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
              </div>
            </div>

            {/* Right Column - Text Block */}
            <div className="lg:py-8">
              <span 
                className="text-xs tracking-[0.3em] uppercase mb-8 block"
                style={{ color: '#a08060' }}
              >
                INTRODUCTION
              </span>
              <h2 
                className="text-3xl md:text-4xl lg:text-5xl font-light text-neutral-800 tracking-tight mb-10 leading-tight"
                style={{ fontFamily: 'Georgia, Times, serif' }}
              >
                Crafting spaces that inspire and endure
              </h2>
              <div className="space-y-6 text-[#6E6E6E] leading-relaxed text-lg">
                <p>
                  Bilgen Sag is the visionary founder and principal designer behind Drossel Design, a distinguished architecture and interior design studio headquartered in Montreal, Canada. With an unwavering commitment to excellence and a passion for creating meaningful spaces, she has established herself as a leading voice in contemporary design.
                </p>
                <p>
                  An interior designer distinguished by both intellectual depth and creative vision, she began her academic journey in the field of Social Sciences, where she cultivated a profound understanding of human behavior, cultural systems, and the subtle forces that shape collective and individual experience. Driven by an innate and enduring curiosity about how spaces influence emotion, identity, and human connection, she pursued further studies in Interior Architecture at Dawson College. By integrating sociological awareness with architectural sensitivity, she approaches each project as both a cultural narrative and a human-centered intervention.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Experience Banner - Full-width with background image and dark overlay */}
      <section 
        className="relative py-32 md:py-40 lg:py-48 px-6 md:px-12"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('https://res.cloudinary.com/drefcs4o2/image/upload/f_auto,q_auto,e_grayscale/v1772046282/04676daa-b3e4-45b7-b5db-5fcf5f35a47e_j3ersd.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <span 
            className="text-8xl md:text-9xl lg:text-[11rem] font-light text-white block mb-6"
            style={{ fontFamily: 'Georgia, Times, serif' }}
          >
            10+
          </span>
          <p className="text-xl md:text-2xl lg:text-3xl text-white/80 font-light tracking-wide">
            Years of Architectural Excellence
          </p>
        </div>
      </section>

      {/* 4. Journey in Design Section - Light background with stats cards */}
      <section className="py-24 md:py-32 lg:py-40 px-6 md:px-12" style={{ backgroundColor: '#F5F5F5' }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid lg:grid-cols-[60%_40%] gap-16 lg:gap-20 items-start">
            {/* Left Column - Narrative Text (60-70%) */}
            <div>
              <span 
                className="text-xs tracking-[0.3em] uppercase mb-8 block"
                style={{ color: '#a08060' }}
              >
                THE JOURNEY
              </span>
              <h2 
                className="text-3xl md:text-4xl lg:text-5xl font-light text-neutral-800 tracking-tight mb-10 leading-tight"
                style={{ fontFamily: 'Georgia, Times, serif' }}
              >
                A Passion for Design
              </h2>
              <div className="space-y-8 text-[#6E6E6E] leading-relaxed text-lg">
                <p>
                  Over the past fifteen years, Bilgen has led the design of more than 250+ residential, commercial, and hospitality projects across North America and Europe. Her portfolio spans from intimate private residences in the Montreal center to commercial store designs around the world shaping the face of each individual cities with brands as ALDO, GARAGE, and REITMANS.
                </p>
                <p>
                  Her design philosophy transcends aesthetics; it is rooted in the belief that space is an active participant in shaping dialogue, behavior, and belonging. Through this interdisciplinary journey, she has established herself as a designer who not only creates interiors, but crafts meaningful spatial experiences grounded in both intellect and authenticity.
                </p>
              </div>
            </div>

            {/* Right Column - Statistics Cards (30-40%) */}
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              <div className="bg-white p-8 md:p-10 text-center shadow-sm">
                <span 
                  className="text-4xl md:text-5xl font-light text-neutral-800 block mb-3"
                  style={{ fontFamily: 'Georgia, Times, serif' }}
                >
                  10+
                </span>
                <span className="text-xs tracking-[0.2em] text-neutral-500 uppercase">Years Experience</span>
              </div>
              <div className="bg-white p-8 md:p-10 text-center shadow-sm">
                <span 
                  className="text-4xl md:text-5xl font-light text-neutral-800 block mb-3"
                  style={{ fontFamily: 'Georgia, Times, serif' }}
                >
                  250+
                </span>
                <span className="text-xs tracking-[0.2em] text-neutral-500 uppercase">Projects</span>
              </div>
              <div className="bg-white p-8 md:p-10 text-center shadow-sm">
                <span 
                  className="text-4xl md:text-5xl font-light text-neutral-800 block mb-3"
                  style={{ fontFamily: 'Georgia, Times, serif' }}
                >
                  150+
                </span>
                <span className="text-xs tracking-[0.2em] text-neutral-500 uppercase">Happy Clients</span>
              </div>
              <div className="bg-white p-8 md:p-10 text-center shadow-sm">
                <span 
                  className="text-4xl md:text-5xl font-light text-neutral-800 block mb-3"
                  style={{ fontFamily: 'Georgia, Times, serif' }}
                >
                  3
                </span>
                <span className="text-xs tracking-[0.2em] text-neutral-500 uppercase">Countries</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Education Section - White background */}
      <section className="py-24 md:py-32 lg:py-40 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <span 
            className="text-xs tracking-[0.3em] uppercase mb-8 block text-center"
            style={{ color: '#a08060' }}
          >
            BACKGROUND
          </span>
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-light text-neutral-800 tracking-tight mb-20 text-center leading-tight"
            style={{ fontFamily: 'Georgia, Times, serif' }}
          >
            Education & Credentials
          </h2>

          {/* Two-column academic structure */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            <div className="text-center md:text-left md:border-r md:border-neutral-200 md:pr-16">
              <span className="text-sm text-neutral-400 uppercase tracking-wider block mb-4">Dawson College</span>
              <h3 
                className="text-xl md:text-2xl font-light text-neutral-800 mb-3"
                style={{ fontFamily: 'Georgia, Times, serif' }}
              >
                Interior Architecture
              </h3>
              <p className="text-neutral-600 mb-4">Diploma in Interior Design</p>
              <p className="text-neutral-500 text-sm leading-relaxed">
                Foundation in spatial design, architectural principles, and creative problem-solving
              </p>
            </div>

            <div className="text-center md:text-left md:pl-8">
              <span className="text-sm text-neutral-400 uppercase tracking-wider block mb-4">McGill University</span>
              <h3 
                className="text-xl md:text-2xl font-light text-neutral-800 mb-3"
                style={{ fontFamily: 'Georgia, Times, serif' }}
              >
                Bachelor in Interior Design
              </h3>
              <p className="text-neutral-600 mb-4">Project Management Certified</p>
              <p className="text-neutral-500 text-sm leading-relaxed">
                Advanced studies in design theory, project management, and professional practice
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. What Drives the Work Section - Large typography with architectural background */}
      <section 
        className="relative py-32 md:py-40 px-6 md:px-12"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://res.cloudinary.com/drefcs4o2/image/upload/f_auto,q_auto/v1771948514/image00018_ijerjy.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-sm tracking-[0.3em] uppercase text-white/60 block mb-8">
            WHAT DRIVES THE WORK
          </span>
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight mb-10 leading-tight"
            style={{ fontFamily: 'Georgia, Times, serif' }}
          >
            The Transition from Facts to Philosophy
          </h2>
          <p className="text-white/80 text-lg md:text-xl leading-relaxed">
            Beyond technical expertise lies a deeper commitment to understanding how spaces shape human experience. Every project is an opportunity to create environments that foster connection, inspire creativity, and stand the test of time.
          </p>
        </div>
      </section>

      {/* 7. Philosophy Section - Dark Block (#1A1A1A) */}
      <section className="py-24 md:py-32 lg:py-40 px-6 md:px-12" style={{ backgroundColor: '#1A1A1A' }}>
        <div className="max-w-5xl mx-auto">
          <span className="text-xs tracking-[0.3em] uppercase mb-8 block text-center" style={{ color: '#808080' }}>
            DESIGN PHILOSOPHY
          </span>
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight mb-20 text-center"
            style={{ fontFamily: 'Georgia, Times, serif' }}
          >
            What We Believe
          </h2>

          {/* Multi-column philosophy grid */}
          <div className="grid md:grid-cols-4 gap-10 md:gap-12 mb-20">
            <div className="text-center">
              <h3 className="text-lg font-medium text-white mb-4">Simplicity</h3>
              <p className="text-[#CFCFCF] text-sm leading-relaxed">
                Design that communicates through restraint. Every element earns its place through purpose.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-medium text-white mb-4">Materiality</h3>
              <p className="text-[#CFCFCF] text-sm leading-relaxed">
                Honoring the inherent qualities of materials. Texture, grain, and finish tell their own story.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-medium text-white mb-4">Context</h3>
              <p className="text-[#CFCFCF] text-sm leading-relaxed">
                Designs that respond to environment, history, and the lives lived within them.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-medium text-white mb-4">Timelessness</h3>
              <p className="text-[#CFCFCF] text-sm leading-relaxed">
                Creating spaces that endure beyond trends. Beauty that deepens with time.
              </p>
            </div>
          </div>

          {/* Philosophy Quote */}
          <div className="max-w-3xl mx-auto text-center pt-16 border-t border-neutral-700">
            <blockquote 
              className="text-2xl md:text-3xl lg:text-4xl text-white font-light leading-relaxed italic mb-8"
              style={{ fontFamily: 'Georgia, Times, serif' }}
            >
              "Design is not about decoration. It's creativity in intelligence having fun."
            </blockquote>
            <span className="text-neutral-500 text-sm tracking-[0.2em] uppercase">— Bilgen Sag</span>
          </div>
        </div>
      </section>

      {/* 8. Quote Section - Light gray background */}
      <section className="py-24 md:py-32 lg:py-40 px-6 md:px-12" style={{ backgroundColor: '#F5F5F5' }}>
        <div className="max-w-4xl mx-auto text-center">
          <blockquote 
            className="text-2xl md:text-3xl lg:text-4xl text-neutral-700 font-light leading-relaxed"
            style={{ fontFamily: 'Georgia, Times, serif' }}
          >
            "My approach to design is deeply rooted in understanding the human experience. Every space tells a story, and my role is to listen carefully to what my clients need — not just what they say, but how they live, work, and dream."
          </blockquote>
          <div className="mt-12">
            <span className="text-neutral-500 text-sm tracking-[0.2em] uppercase">— Bilgen Sag</span>
          </div>
        </div>
      </section>

      {/* Testimonials - Apple-inspired glass design on dark */}
      <section 
        className="py-24 md:py-32 lg:py-40 px-6 md:px-12 relative overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)'
        }}
      >
        {/* Subtle gradient orbs for depth */}
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, rgba(120,119,198,0.3) 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, rgba(255,182,193,0.2) 0%, transparent 70%)' }} />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <span className="text-xs tracking-[0.3em] text-neutral-500 uppercase mb-6 block text-center">
            CLIENT WORDS
          </span>
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-light text-white tracking-tight mb-20 text-center"
            style={{ fontFamily: 'Georgia, Times, serif' }}
          >
            Testimonials
          </h2>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="relative group"
              >
                {/* Glass card */}
                <div 
                  className="relative p-8 md:p-10 rounded-3xl border border-white/10 transition-all duration-500 group-hover:border-white/20 group-hover:scale-[1.02]"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)'
                  }}
                >
                  {/* Quote icon */}
                  <div className="mb-6">
                    <svg className="w-8 h-8 text-white/20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>
                  
                  <p className="text-white/80 leading-relaxed mb-8 text-base">
                    {testimonial.text}
                  </p>
                  
                  <div className="pt-6 border-t border-white/10">
                    <p className="text-white font-medium">{testimonial.name}</p>
                    <p className="text-white/40 text-sm mt-1">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final Call to Action - Subtle stone texture background */}
      <section 
        className="py-24 md:py-32 lg:py-40 px-6 md:px-12 relative"
        style={{ 
          backgroundColor: '#F5F5F5',
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23e0e0e0' fill-opacity='0.3' fill-rule='evenodd'/%3E%3C/svg%3E")`
        }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl font-light text-neutral-800 tracking-tight mb-8"
            style={{ fontFamily: 'Georgia, Times, serif' }}
          >
            Let's Create Something Beautiful Together
          </h2>
          <p className="text-neutral-500 mb-12 text-lg md:text-xl leading-relaxed">
            Ready to transform your space? I'd love to hear about your project and explore how we can bring your vision to life.
          </p>
          
          {/* Contact buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a 
              href="mailto:sag.bilgen@gmail.com"
              className="text-neutral-800 text-sm tracking-[0.2em] uppercase border border-neutral-800 px-12 py-5 hover:bg-neutral-800 hover:text-white transition-all duration-300"
            >
              Get in Touch
            </a>
            <a 
              href="tel:+15145505138"
              className="text-neutral-500 text-sm tracking-[0.2em] uppercase px-12 py-5 hover:text-neutral-800 transition-all duration-300"
            >
              +1 (514) 550 5138
            </a>
          </div>

          {/* Social icons */}
          <div className="flex items-center justify-center gap-8 pt-8 border-t border-neutral-300">
            <a 
              href="https://www.instagram.com/sag.bilgen?igsh=cHBjcmNyaDdqNGk4" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-neutral-700 transition-colors"
            >
              <InstagramIcon />
            </a>
            <a 
              href="https://www.linkedin.com/in/bilgen-sag" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-neutral-700 transition-colors"
            >
              <LinkedInIcon />
            </a>
            <a 
              href="mailto:sag.bilgen@gmail.com"
              className="text-neutral-400 hover:text-neutral-700 transition-colors"
            >
              <EmailIcon />
            </a>
          </div>
          
          {/* Back Button */}
          <div className="mt-16">
            <button
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-3 mx-auto text-neutral-600 text-sm tracking-[0.2em] uppercase hover:text-neutral-900 transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Home
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

// Footer
function Footer() {
  return (
    <footer className="py-8 px-6 md:px-12 bg-neutral-950">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-neutral-600 text-xs">
        <p>© {new Date().getFullYear()} Drossel Design. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="https://www.instagram.com/sag.bilgen?igsh=cHBjcmNyaDdqNGk4" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-400 transition-colors">Instagram</a>
          <a href="https://www.linkedin.com/in/bilgen-sag" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-400 transition-colors">LinkedIn</a>
          <a href="https://wa.me/15145505138" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-400 transition-colors">WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}

// Extended project type with full metadata
interface ProjectWithMeta {
  id: number;
  title: string;
  category: string;
  subcategory?: string;
  image: string;
  heroImage?: string;
  images: string[];
  description?: string;
  year?: string;
  location?: string;
  area?: string;
  status?: string;
}

// Project Detail Page Template - Minimal architecture portfolio style
function ProjectModal({ project, onClose }: { project: ProjectWithMeta; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  // Use project-specific metadata or defaults
  const projectMeta = {
    location: project.location || 'Montreal, Canada',
    year: project.year || '2024',
    area: project.area || '2,500 sq ft',
    category: project.subcategory || project.category,
    status: project.status || 'Completed',
  };

  const projectDescription = project.description || 
    'A thoughtfully designed space that balances aesthetics with functionality. This project showcases our commitment to creating environments that enhance daily living through careful attention to light, materials, and spatial flow.';

  return (
    <div className="fixed inset-0 z-[100] bg-white overflow-y-auto">
      {/* 1. Full-width Hero Image (Banner) with overlay elements */}
      <div className="w-full h-[60vh] md:h-[70vh] relative">
        <img
          src={project.heroImage || project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        
        {/* Top Left - DROSSEL DESIGN text */}
        <div className="absolute top-6 left-6 md:top-8 md:left-12 z-10">
          <span className="text-sm md:text-base tracking-[0.2em] font-medium text-white">
            DROSSEL DESIGN
          </span>
        </div>
        
        {/* Top Right - Logo */}
        <div className="absolute top-6 right-6 md:top-8 md:right-12 z-10">
          <img 
            src="https://res.cloudinary.com/drefcs4o2/image/upload/v1772730156/logo_transparent_sk6mxc.png"
            alt="Drossel Design Logo"
            className="h-8 md:h-10 w-auto invert brightness-0 contrast-200"
            style={{ filter: 'brightness(0) invert(1)' }}
          />
        </div>
        
        {/* Bottom Left - Back Button */}
        <button
          onClick={onClose}
          className="absolute bottom-6 left-6 md:bottom-8 md:left-12 z-10 flex items-center gap-2 text-white/80 hover:text-white transition-colors group"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="text-sm tracking-[0.15em] uppercase">Back</span>
        </button>
      </div>

      {/* 2. Project Information Section - Two column layout */}
      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid md:grid-cols-[70%_30%] gap-12 md:gap-16">
          {/* Left Column - Title and Description (70% width) */}
          <div>
            <span className="text-xs tracking-[0.3em] text-neutral-400 uppercase mb-4 block">
              {projectMeta.category}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-neutral-900 tracking-tight mb-8" style={{ fontFamily: 'Georgia, Times, serif' }}>
              {project.title}
            </h1>
            <div className="space-y-6 text-neutral-600 leading-relaxed text-lg">
              <p>{projectDescription}</p>
            </div>
          </div>

          {/* Right Column - Project Metadata (30% width) */}
          <div className="md:border-l md:border-neutral-200 md:pl-12">
            <div className="space-y-8">
              <div>
                <span className="text-xs tracking-[0.2em] text-neutral-400 uppercase block mb-2">Location</span>
                <p className="text-neutral-900 font-medium">{projectMeta.location}</p>
              </div>
              <div>
                <span className="text-xs tracking-[0.2em] text-neutral-400 uppercase block mb-2">Year</span>
                <p className="text-neutral-900 font-medium">{projectMeta.year}</p>
              </div>
              <div>
                <span className="text-xs tracking-[0.2em] text-neutral-400 uppercase block mb-2">Area</span>
                <p className="text-neutral-900 font-medium">{projectMeta.area}</p>
              </div>
              <div>
                <span className="text-xs tracking-[0.2em] text-neutral-400 uppercase block mb-2">Status</span>
                <p className="text-neutral-900 font-medium">{projectMeta.status}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Vertical Image Gallery - Large centered images stacked vertically */}
      <div className="max-w-[1100px] mx-auto px-6 md:px-12 pb-24">
        <div className="space-y-12 md:space-y-16">
          {project.images.map((img, index) => (
            <div key={index} className="w-full">
              <img
                src={img}
                alt={`${project.title} - Image ${index + 1}`}
                className="w-full h-auto object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Back to Projects Link */}
      <div className="max-w-[1100px] mx-auto px-6 md:px-12 pb-24">
        <div className="border-t border-neutral-200 pt-12">
          <button
            onClick={onClose}
            className="flex items-center gap-3 text-neutral-900 text-sm tracking-[0.2em] uppercase bg-neutral-100 px-8 py-4 hover:bg-neutral-900 hover:text-white transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Projects
          </button>
        </div>
      </div>
    </div>
  );
}

// Main App Component
export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectWithMeta | null>(null);
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navigateToSection = useCallback((section: string) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const navigateToProjects = useCallback(() => {
    setCurrentPage('home');
    setTimeout(() => {
      const projectsSection = document.getElementById('projects');
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  }, []);

  const handleProjectClick = (project: ProjectWithMeta) => {
    setSelectedProject(project);
  };

  const renderPage = () => {
    if (currentPage === 'home') {
      return (
        <>
          <HeroSection />
          <AboutSection setCurrentPage={setCurrentPage} />
          <OurServicesSection setCurrentPage={setCurrentPage} />
          <ProjectsSection onProjectClick={handleProjectClick} />
          <PhilosophySection />
          <ContactSection />
        </>
      );
    }
    
    if (currentPage === 'designer') {
      return <DesignerPage setCurrentPage={setCurrentPage} />;
    }
    
    if (currentPage === 'services') {
      return <ServicesPage setCurrentPage={setCurrentPage} navigateToProjects={navigateToProjects} />;
    }
    
    if (currentPage.startsWith('category-')) {
      const categoryId = currentPage.replace('category-', '');
      return <CategoryProjectsPage categoryId={categoryId} setCurrentPage={setCurrentPage} />;
    }
    
    if (currentPage === 'service-how-we-work') {
      return <HowWeWorkPage setCurrentPage={setCurrentPage} />;
    }
    
    return null;
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation 
        isScrolled={isScrolled} 
        onNavigate={navigateToSection} 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      
      {renderPage()}
      
      <Footer />

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </div>
  );
}
