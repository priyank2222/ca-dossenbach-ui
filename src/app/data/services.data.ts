export interface Service {
  id: string;
  number: string;
  title: string;
  image: string;
  shortDescription: string;
  longDescription: string;

  detailHeading: string;
  detailLeftTitle: string;
  detailLeftText: string;
  detailRightTitle: string;
  detailPoints: string[];

  howWeHelpTitle: string;
  howWeHelpText: string;
  deliverables: string[];
}

export const SERVICES: Service[] = [
  {
    id: 'individual-advisory',
    number: '01',
    title: 'Individual Advisory',
    image: '/assets/service-1.jpg',
    shortDescription:
      'Personalized advisory services for individuals and professionals.',
    longDescription:
      'Our individual advisory services focus on helping clients manage personal finances, taxation, compliance, and long-term financial planning with confidence and clarity.',

    detailHeading: 'Common individual concerns',
    detailLeftTitle: 'Personal financial challenges',
    detailLeftText:
      'Individuals often face challenges related to income tax planning, investment structuring, regulatory compliance, and wealth preservation. Without expert guidance, these challenges can result in inefficiencies and unnecessary tax exposure.',

    detailRightTitle: 'When should you consult us?',
    detailPoints: [
      'You want to optimize your income tax liabilities',
      'You need assistance with tax filing and compliance',
      'You are planning investments or asset restructuring',
      'You want clarity on financial regulations',
      'You need professional financial guidance'
    ],

    howWeHelpTitle: 'How we support you',
    howWeHelpText:
      'We take a practical and structured approach to personal advisory. Our focus goes beyond compliance — we help you understand your financial position, plan efficiently, and make informed decisions.',

    deliverables: [
      'Income tax computation and filing',
      'Personal tax planning strategies',
      'Investment and asset structuring advice',
      'Compliance review and risk assessment',
      'Ongoing advisory support'
    ]
  },

  {
    id: 'corporate-advisory',
    number: '02',
    title: 'Corporate Advisory',
    image: '/assets/service-2.jpg',
    shortDescription:
      'Strategic advisory services for growing businesses and corporates.',
    longDescription:
      'Our corporate advisory services assist businesses with audits, regulatory compliance, structuring, and strategic financial planning for sustainable growth.',

    detailHeading: 'Business advisory focus',
    detailLeftTitle: 'Business & compliance challenges',
    detailLeftText:
      'Corporates operate in complex regulatory environments involving audits, statutory compliance, and financial reporting. Professional advisory ensures transparency, compliance, and long-term stability.',

    detailRightTitle: 'When should a business engage us?',
    detailPoints: [
      'You require statutory or internal audits',
      'You are expanding or restructuring your business',
      'You need regulatory and compliance support',
      'You want strategic financial planning',
      'You require expert advisory for growth'
    ],

    howWeHelpTitle: 'Our advisory approach',
    howWeHelpText:
      'We work closely with management to understand business objectives and challenges. Our advisory approach combines compliance expertise with strategic insight.',

    deliverables: [
      'Statutory and internal audit services',
      'Regulatory compliance management',
      'Business structuring and restructuring',
      'Financial analysis and reporting',
      'Strategic advisory and growth planning'
    ]
  }
];
