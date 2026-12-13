export interface ProjectItem {
  id: string;
  title: string;
  popupTitle: string;
  description: string;
  originalImagePath: string;
  imageSrc?: string;
  category: string;
}

export const projectsPageData = {
  bannerOriginalPath: 'assets/img/banners/projects.png',
  items: [
    {
      id: 'solar-rc-plane',
      title: 'Solar Powered radio controlled plane',
      popupTitle: 'SOLAR POWERED RADIO CONTROLLED PLANE',
      description:
        'Renewable solar energy powers the RC plane motor, which requires 6-7 volts and 40-60 amps. To meet this demand, 14 solar cells with 0.5 volts and 6 amps panels were installed on the aircraft for energy generation.',
      originalImagePath: 'assets/img/PROJECTS/solarplane.jpg', imageSrc: '/images/projects/solar-rc-plane.jpg',
      category: 'Sustainable Aviation',
    },
    {
      id: 'umantis',
      title: 'UMANTIS',
      popupTitle: 'UMANTIS',
      description:
        'Unmanned aerial navigation and terrestrial vehicle developed with aerial and terrestrial surveillance vehicle. A prototype was developed of the hybrid version.',
      originalImagePath: 'assets/img/PROJECTS/umatis.jpg', imageSrc: '/images/projects/umantis.jpg',
      category: 'Hybrid Vehicle',
    },
    {
      id: 'haaps',
      title: 'HAAPS',
      popupTitle: 'HAAPS',
      description:
        'High Altitude Aeronautical Platform Station. They are operated in 17-22 km altitude of stratospheric layer. It is developed for long range wireless narrow band and broadband telecommunications as well as broadcasting.',
      originalImagePath: 'assets/img/PROJECTS/HAAPS.jpg', imageSrc: '/images/projects/haaps.jpg',
      category: 'Stratospheric Platform',
    },
    {
      id: 'aerial-crop-yield-estimator',
      title: 'Aerial Crop Yield Estimator',
      popupTitle: 'AERIAL CROP YIELD ESTIMATOR',
      description:
        'Developing a precise aerial crop yield estimator using data from UAVs and advanced deep learning techniques, such as convolutional neural networks.',
      originalImagePath: 'assets/img/PROJECTS/cropyield.png', imageSrc: '/images/projects/aerial-crop-yield-estimator.png',
      category: 'Agri-Tech & AI',
    },
    {
      id: 'aerial-crop-health-monitoring',
      title: 'Aerial Crop Health Monitoring System',
      popupTitle: 'AERIAL CROP HEALTH MONITORING SYSTEM',
      description:
        'Utilising the NDVI approach, crop health is monitored based on the light reflection of healthy and unhealthy plants.',
      originalImagePath: 'assets/img/PROJECTS/Health_monitoring_system.jpg', imageSrc: '/images/projects/aerial-crop-health-monitoring.jpg',
      category: 'Agri-Tech & Sensing',
    },
    {
      id: 'aerial-pesticide-sprayer',
      title: 'Aerial Pesticide Sprayer',
      popupTitle: 'AERIAL PESTICIDE SPRAYER',
      description:
        'This aircraft can access sensitive and hard-to-reach areas, enabling the development of an aerial pesticide sprayer for precise crop protection at a fixed altitude.',
      originalImagePath: 'assets/img/PROJECTS/aerial_pesticide_sprayer.jpg', imageSrc: '/images/projects/aerial-pesticide-sprayer.jpg',
      category: 'Precision Agriculture',
    },
    {
      id: 'hot-wire-airfoil-cutter',
      title: 'Hot Wire Airfoil Cutter',
      popupTitle: 'HOT AIRFOIL CUTTER',
      description:
        'It is a device based on heating principle. The hot wire enables to pass through the specific material. It was designed and fabricated to obtain airfoil structure for the wings.',
      originalImagePath: 'assets/img/PROJECTS/Hot_airfoil_cutter.jpg', imageSrc: '/images/projects/hot-wire-airfoil-cutter.jpg',
      category: 'Fabrication Tooling',
    },
    {
      id: 'surveillance-drone',
      title: 'Surveillance Drone',
      popupTitle: 'SURVELLIANCE DRONE',
      description:
        'The autonomous drone, weighing approximately 2.5 kg, is configured in an H shape for optimal stability during perimeter surveillance. It employs a Pixhawk flight controller for precise autonomous operations, with Mission Planner serving as the ground control station (GCS). The onboard Raspberry Pi enhances computational capabilities, and the drone is versatile enough for payload dropping.',
      originalImagePath: 'assets/img/PROJECTS/surveillance_drone.jpg', imageSrc: '/images/projects/surveillance-drone.jpg',
      category: 'Autonomous UAV',
    },
    {
      id: 'autonomous-plane',
      title: 'Autonomous Plane',
      popupTitle: 'AUTONOMOUS PLANE',
      description:
        'An autonomous fixed wing UAV for payload dropping and medical kit is an unmanned aerial vehicle that has a fixed wing design and can fly without human intervention to deliver medical supplies or equipment to a desired location. Autonomous fixed wing UAVs can be useful for emergency situations, rural areas, or remote locations where conventional delivery methods are not feasible or safe.',
      originalImagePath: 'assets/img/PROJECTS/Autonomous_plane.jpg', imageSrc: '/images/projects/autonomous-plane.jpg',
      category: 'Autonomous Fixed-Wing',
    },
    {
      id: 'vtol-project',
      title: 'V-TOL Project',
      popupTitle: 'V-TOL',
      description:
        'Vertical Takeoff Landing is of the successful team project accomplished by Aero Club Nitte. It had won the "Best project of the year award" at the major Project Expro exhibition and competition, 2024. It is fully hand-crafted.',
      originalImagePath: 'assets/img/PROJECTS/V-TOL UAV.jpg', imageSrc: '/images/projects/vtol-uav.jpg',
      category: 'Award-Winning VTOL',
    },
  ] satisfies ProjectItem[],
};
