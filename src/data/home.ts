export interface WhatWeDoItem {
  id: string;
  title: string;
  description: string;
  originalImagePath: string;
  imageSrc?: string;
}

export interface SponsorItem {
  id: string;
  name: string;
  originalImagePath: string;
  imageSrc?: string;
}

export interface GalleryItem {
  id: string;
  slideNumber: number;
  label: string;
  originalImagePath: string;
  imageSrc?: string;
}

export const homeData = {
  hero: {
    headline: 'WELCOME TO AEROCLUB NITTE',
    tagline: '"If it\'s about the skies, then it\'s about us."',
    videoUrl: 'https://youtu.be/fwTKtaPnbeQ?si=-cq_9DW1b8SaWetl',
    videoEmbedId: 'fwTKtaPnbeQ',
    bannerOriginalPath: 'assets/img/AERO/banner-home.png',
    bannerImageSrc: '/images/home/banner-home.png',
  },
  about: {
    title: 'About Us',
    description:
      'Aero Club, Nitte aims to become a leading force in drone technology and innovation by fostering technical excellence, building a vibrant aviation community, and expanding its global influence. Our approach includes hosting RC aeromodelling workshops, engaging in outreach programs, and pursuing collaborative opportunities. We have a proven track record of success, having won numerous competitions and actively participating in prestigious events at IITs, where we have consistently achieved top honors',
    vision:
      'To become a leading force in drone technology and innovation, Aero Club, Nitte envisions fostering technical excellence, building a vibrant aviation community, and expanding its global influence through RC aeromodelling workshops, outreach programs, and collaboration',
    mission:
      'Our mission is to share knowledge and expertise while nurturing a vibrant and influential aviation community, all underpinned by our steadfast commitment to excellence as we continually inspire and propel our members to achieve remarkable success in the aviation realm',
  },
  whatWeDo: {
    title: 'What We Do',
    subtitle:
      'AeroClub is where innovation meets aviation. From RC planes to drones, we design, build and fly, pushing the limits of aerospace technology.',
    items: [
      {
        id: 'rc-aeromodelling',
        title: 'RC Aeromodelling Workshop',
        description:
          'This workshop gives hands on training in building and understanding theory behind Radio-Controlled fixed wing planes.',
        originalImagePath: 'assets/img/home/rc_aeromodelling.jpg', imageSrc: '/images/home/rc-aeromodelling.jpg',
      },
      {
        id: 'multicopter',
        title: 'Multicopter Workshop',
        description:
          "A multi-rotor workshop is a hands-on event where participants learn to build and fly their own drones, gaining practical skills in drone assembly and flight operation. It's an ideal introduction to the world of drone technology and offers a fun and educational experience.",
        originalImagePath: 'assets/img/home/quad.jpg', imageSrc: '/images/home/quadcopter-workshop.jpg',
      },
      {
        id: 'autonomous-uav',
        title: 'Autonomous UAV Workshop',
        description:
          'This workshop gives hands on experince in building Autonomus UAV. The participants will be working with flight controllers and GPS Modules to achieve autonomus flight.',
        originalImagePath: 'assets/img/home/Autonomous_UAV.jpg', imageSrc: '/images/home/autonomous-uav.jpg',
      },
      {
        id: 'advanced-uav-training',
        title: 'Advanced UAV Flying Training',
        description:
          'Advanced UAV flying training is a comprehensive process that seamlessly integrates simulations and hands-on field training. This multifaceted approach equips pilots with the necessary skills and expertise to operate UAVs effectively in complex real-world environments.',
        originalImagePath: 'assets/img/home/pilot_training.jpg', imageSrc: '/images/home/pilot-training.jpg',
      },
      {
        id: 'national-zonal-competitions',
        title: 'National and Zonal Competitions',
        description:
          'Participating in national and zonal level competitions offers numerous benefits. Firstly, it provides a platform for individuals to showcase their talents and skills on a broader stage, helping them gain recognition and exposure.',
        originalImagePath: 'assets/img/achieve/Boeing-Finals.jpg',
        imageSrc: '/images/achievements/boeing-finals-2024.jpg',
      },
      {
        id: 'government-funded-projects',
        title: 'Government Funded Projects',
        description:
          'Government-funded projects are harnessing the power of innovation by pitching drone solution ideas at various events. This proactive approach aims to address real-life problems through cutting-edge technology, fostering a brighter future for society.',
        originalImagePath: 'assets/img/home/nain.jpg', imageSrc: '/images/home/nain-funded-projects.jpg',
      },
    ] satisfies WhatWeDoItem[],
  },
  sponsors: {
    title: 'Sponsors',
    subtitle: 'Innovation Takes Flight with Our Sponsors!',
    items: [
      { id: 'solidworks', name: 'SolidWorks', originalImagePath: 'assets/img/AERO/sponsers/solidworks.png', imageSrc: '/images/sponsors/solidworks.png' },
      { id: 'ecalc', name: 'eCalc', originalImagePath: 'assets/img/AERO/sponsers/ecalc.png', imageSrc: '/images/sponsors/ecalc.png' },
      { id: 'xps', name: 'XPS', originalImagePath: 'assets/img/AERO/sponsers/xps.png', imageSrc: '/images/sponsors/xps.png' },
      { id: 'ansys', name: 'ANSYS', originalImagePath: 'assets/img/AERO/sponsers/ansys.png', imageSrc: '/images/sponsors/ansys.png' },
      { id: 'hitec', name: 'Hitec', originalImagePath: 'assets/img/AERO/sponsers/hitec.png', imageSrc: '/images/sponsors/hitec.png' },
      { id: 'cuav', name: 'CUAV', originalImagePath: 'assets/img/AERO/sponsers/cuav.jpg', imageSrc: '/images/sponsors/cuav.jpg' },
    ] satisfies SponsorItem[],
  },
  gallery: {
    title: 'Gallery',
    subtitle:
      'From dreams taking flight to moments that define us, we capture every step of our journey in the skies.',
    items: [
      { id: 'gallery-1', slideNumber: 1, label: 'AeroClub Gallery Slide 01', originalImagePath: 'assets/img/gallery/1.png', imageSrc: '/images/gallery-slides/gallery-01.png' },
      { id: 'gallery-2', slideNumber: 2, label: 'AeroClub Gallery Slide 02', originalImagePath: 'assets/img/gallery/2.png', imageSrc: '/images/gallery-slides/gallery-02.png' },
      { id: 'gallery-3', slideNumber: 3, label: 'AeroClub Gallery Slide 03', originalImagePath: 'assets/img/gallery/3.png', imageSrc: '/images/gallery-slides/gallery-03.png' },
      { id: 'gallery-4', slideNumber: 4, label: 'AeroClub Gallery Slide 04', originalImagePath: 'assets/img/gallery/4.png', imageSrc: '/images/gallery-slides/gallery-04.png' },
      { id: 'gallery-5', slideNumber: 5, label: 'AeroClub Gallery Slide 05', originalImagePath: 'assets/img/gallery/5.png', imageSrc: '/images/gallery-slides/gallery-05.png' },
      { id: 'gallery-6', slideNumber: 6, label: 'AeroClub Gallery Slide 06', originalImagePath: 'assets/img/gallery/6.png', imageSrc: '/images/gallery-slides/gallery-06.png' },
      { id: 'gallery-7', slideNumber: 7, label: 'AeroClub Gallery Slide 07', originalImagePath: 'assets/img/gallery/7.png', imageSrc: '/images/gallery-slides/gallery-07.png' },
      { id: 'gallery-8', slideNumber: 8, label: 'AeroClub Gallery Slide 08', originalImagePath: 'assets/img/gallery/8.png', imageSrc: '/images/gallery-slides/gallery-08.png' },
      { id: 'gallery-9', slideNumber: 9, label: 'AeroClub Gallery Slide 09', originalImagePath: 'assets/img/gallery/9.png', imageSrc: '/images/gallery-slides/gallery-09.png' },
      { id: 'gallery-10', slideNumber: 10, label: 'AeroClub Gallery Slide 10', originalImagePath: 'assets/img/gallery/10.png', imageSrc: '/images/gallery-slides/gallery-10.png' },
      { id: 'gallery-11', slideNumber: 11, label: 'AeroClub Gallery Slide 11', originalImagePath: 'assets/img/gallery/11.png', imageSrc: '/images/gallery-slides/gallery-11.png' },
      { id: 'gallery-12', slideNumber: 12, label: 'AeroClub Gallery Slide 12', originalImagePath: 'assets/img/gallery/12.png', imageSrc: '/images/gallery-slides/gallery-12.png' },
      { id: 'gallery-13', slideNumber: 13, label: 'AeroClub Gallery Slide 13', originalImagePath: 'assets/img/gallery/13.png', imageSrc: '/images/gallery-slides/gallery-13.png' },
      { id: 'gallery-14', slideNumber: 14, label: 'AeroClub Gallery Slide 14', originalImagePath: 'assets/img/gallery/14.png', imageSrc: '/images/gallery-slides/gallery-14.png' },
      { id: 'gallery-15', slideNumber: 15, label: 'AeroClub Gallery Slide 15', originalImagePath: 'assets/img/gallery/15.png', imageSrc: '/images/gallery-slides/gallery-15.png' },
      { id: 'gallery-16', slideNumber: 16, label: 'AeroClub Gallery Slide 16', originalImagePath: 'assets/img/gallery/16.png', imageSrc: '/images/gallery-slides/gallery-16.png' },
      { id: 'gallery-17', slideNumber: 17, label: 'AeroClub Gallery Slide 17', originalImagePath: 'assets/img/gallery/17.png', imageSrc: '/images/gallery-slides/gallery-17.png' },
      { id: 'gallery-18', slideNumber: 18, label: 'AeroClub Gallery Slide 18', originalImagePath: 'assets/img/gallery/18.jpg', imageSrc: '/images/gallery-slides/gallery-18.jpg' },
      { id: 'gallery-19', slideNumber: 19, label: 'AeroClub Gallery Slide 19', originalImagePath: 'assets/img/gallery/19.png', imageSrc: '/images/gallery-slides/gallery-19.png' },
      { id: 'gallery-20', slideNumber: 20, label: 'AeroClub Gallery Slide 20', originalImagePath: 'assets/img/gallery/20.png', imageSrc: '/images/gallery-slides/gallery-20.png' },
      { id: 'gallery-21', slideNumber: 21, label: 'AeroClub Gallery Slide 21', originalImagePath: 'assets/img/gallery/21.JPG', imageSrc: '/images/gallery-slides/gallery-21.jpg' },
    ] satisfies GalleryItem[],
  },
};
