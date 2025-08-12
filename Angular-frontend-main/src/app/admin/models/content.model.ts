export interface WebsiteContent {
  home: {
    banner1: string;
    banner2: string;
    banner3: string;
    welcomeText: string;
  };
  about: {
    image: string;
    text1: string;
    text2: string;
    founders: {
      name: string;
      role: string;
      image: string;
      bio: string;
      social: {
        linkedin: string;
        twitter: string;
      };
    }[];
    milestones: {
      year: string;
      event: string;
    }[];
    stats: {
      value: string;
      label: string;
      icon: string;
    }[];
  };
  services: {
    service1: string;
    service2: string;
    service3: string;
    features: {
      title: string;
      description: string;
      icon: string;
    }[];
  };
  tickets?: {
    bookingInfo: string;
    cancellationPolicy: string;
  };
}