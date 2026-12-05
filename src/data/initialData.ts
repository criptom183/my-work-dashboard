import { DashboardData } from '../types';
import { getCurrentCalendarMonthLabel, mergeAndSortMonths } from '../utils/monthHelper';

export const DEFAULT_GOOGLE_SHEET_ID = '1hhkDMmIfj80Qbj8PKwXMNyJESmdX9EvfzNQQxaNsO0g';
export const DEFAULT_GOOGLE_SHEET_URL = `https://docs.google.com/spreadsheets/d/${DEFAULT_GOOGLE_SHEET_ID}/edit?usp=sharing`;
export const DEPRECATED_SHEET_IDS = ['1kjl8y3eBy0lJ8x8i4pk4pLhrBs4zy9jQ'];

const defaultCurrentMonth = getCurrentCalendarMonthLabel();
const defaultAvailableMonths = mergeAndSortMonths([['Sep 2026', 'Oct 2026', 'Nov 2026']], true);

export const initialDashboardData: DashboardData = {
  fileName: 'Live Google Sheet',
  sheetSourceUrl: DEFAULT_GOOGLE_SHEET_URL,
  lastUpdated: 'Monthly Report - Active Period',
  period: defaultCurrentMonth,
  selectedMonth: defaultCurrentMonth,
  availableMonths: defaultAvailableMonths,
  worksCompleted: [
    {
      id: 'work-1',
      activity: 'Reels Video',
      count: 3,
      category: 'Video Production',
      notes: 'Short-form promotional & educational reels',
      customNote: 'Approval Pending',
      monthlyNotes: {
        'Nov 2026': 'Approval Pending',
      },
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 7,
        'Oct 2026': 9,
        'Nov 2026': 3,
      },
      subItems: [
        {
          id: 'sub-1794289142891-hiax',
          title: 'Oil and Gas',
          note: 'Approved',
          createdAt: '2026-11-10T05:39:02.891Z',
        },
        {
          id: 'sub-1794289296342-h5sb',
          title: 'Rental and Leasing',
          note: 'Approval Pending',
          createdAt: '2026-11-10T05:41:36.342Z',
        },
        {
          id: 'sub-1794289315102-jxix',
          title: 'Farm Fleet & Equipments',
          note: 'Approval Pending',
          createdAt: '2026-11-10T05:41:55.102Z',
        },
      ],
      monthlySubItems: {
        'Nov 2026': [
          {
            id: 'sub-1794289142891-hiax',
            title: 'Oil and Gas',
            note: 'Approved',
            createdAt: '2026-11-10T05:39:02.891Z',
          },
          {
            id: 'sub-1794289296342-h5sb',
            title: 'Rental and Leasing',
            note: 'Approval Pending',
            createdAt: '2026-11-10T05:41:36.342Z',
          },
          {
            id: 'sub-1794289315102-jxix',
            title: 'Farm Fleet & Equipments',
            note: 'Approval Pending',
            createdAt: '2026-11-10T05:41:55.102Z',
          },
        ],
      },
    },
    {
      id: 'work-2',
      activity: 'Long Video',
      count: 1,
      category: 'Video Production',
      notes: 'In-depth product feature walk-through video',
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 3,
        'Oct 2026': 2,
        'Nov 2026': 1,
      },
      subItems: [
        {
          id: 'sub-1794289334975-3k59',
          title: 'Predictive Maintenance',
          note: 'Uploaded to Drive',
          createdAt: '2026-11-10T05:42:14.975Z',
        },
      ],
      monthlySubItems: {
        'Nov 2026': [
          {
            id: 'sub-1794289334975-3k59',
            title: 'Predictive Maintenance',
            note: 'Uploaded to Drive',
            createdAt: '2026-11-10T05:42:14.975Z',
          },
        ],
      },
    },
    {
      id: 'work-3',
      activity: 'Viral Clips',
      count: 2,
      category: 'Marketing Deliverable',
      notes: 'High-impact viral highlight video snippets',
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 7,
        'Oct 2026': 3,
        'Nov 2026': 2,
      },
      subItems: [
        {
          id: 'sub-1794298998460-zjoa',
          title: 'Solutions Provided by Vzone',
          note: 'Motion Graphics',
          createdAt: '2026-11-10T08:23:18.460Z',
        },
      ],
      monthlySubItems: {
        'Nov 2026': [
          {
            id: 'sub-1794298998460-zjoa',
            title: 'Solutions Provided by Vzone',
            note: 'Motion Graphics',
            createdAt: '2026-11-10T08:23:18.460Z',
          },
        ],
      },
    },
    {
      id: 'work-4',
      activity: 'Social posts',
      count: 5,
      category: 'Social Media',
      notes: 'Educational, promotional, and brand awareness posts for feed',
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 14,
        'Oct 2026': 23,
        'Nov 2026': 5,
      },
    },
    {
      id: 'work-5',
      activity: 'GMB Posts',
      count: 5,
      category: 'Social Media',
      notes: 'Google Business Profile updates for local prominence',
      customNote: 'Optimised Posts for Google Business Listing',
      monthlyNotes: {
        'Nov 2026': 'Optimised Posts for Google Business Listing',
      },
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 14,
        'Oct 2026': 23,
        'Nov 2026': 5,
      },
    },
    {
      id: 'work-6',
      activity: 'Corousals',
      count: 1,
      category: 'Social Media',
      notes: 'Multi-slide carousels detailing feature breakdowns',
      customNote: 'Including News Carousels',
      monthlyNotes: {
        'Nov 2026': 'Including News Carousels',
      },
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 0,
        'Oct 2026': 11,
        'Nov 2026': 1,
      },
      subItems: [
        {
          id: 'sub-1794289374592-l389',
          title: 'UAE to allow two-year car registration',
          note: 'Uploaded to drive',
          createdAt: '2026-11-10T05:42:54.592Z',
        },
      ],
      monthlySubItems: {
        'Nov 2026': [
          {
            id: 'sub-1794289374592-l389',
            title: 'UAE to allow two-year car registration',
            note: 'Uploaded to drive',
            createdAt: '2026-11-10T05:42:54.592Z',
          },
        ],
      },
    },
    {
      id: 'work-7',
      activity: 'Infographics',
      count: 0,
      category: 'Design & Web',
      notes: 'Technical fuel monitoring workflow schematic graphic',
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 2,
        'Oct 2026': 0,
        'Nov 2026': 0,
      },
    },
    {
      id: 'work-8',
      activity: 'Ebooks',
      count: 0,
      category: 'Marketing Deliverable',
      notes: 'Fuel Monitoring eBook lead magnet asset',
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 5,
        'Oct 2026': 0,
        'Nov 2026': 0,
      },
    },
    {
      id: 'work-9',
      activity: 'Customer Logos',
      count: 0,
      category: 'Branding & Video',
      notes: 'Vector brand logos and client trust badge assets',
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 25,
        'Oct 2026': 0,
        'Nov 2026': 0,
      },
    },
    {
      id: 'work-10',
      activity: 'Website banner images',
      count: 0,
      category: 'Design & Web',
      notes: 'Hero banners, promo graphics, and feature banners delivered for web portal',
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 21,
        'Oct 2026': 0,
        'Nov 2026': 0,
      },
    },
    {
      id: 'work-11',
      activity: 'Pinned post for Instagram',
      count: 0,
      category: 'Social Media',
      notes: 'Primary brand positioning pinned post',
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 1,
        'Oct 2026': 0,
        'Nov 2026': 0,
      },
    },
    {
      id: 'work-12',
      activity: 'Video branding page Desig.',
      count: 0,
      category: 'Design & Web',
      notes: "Custom layout created strictly adhering to Anwar sir's design guidelines",
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 1,
        'Oct 2026': 0,
        'Nov 2026': 0,
      },
    },
    {
      id: 'work-13',
      activity: 'Local Listing Page Research',
      count: 1,
      category: 'Design & Web',
      notes: 'Directory listings, citations, and local map discovery audit',
      customNote: 'Unit - Hours. Find Websites for NAP Listing. Bahrain Details Pending',
      monthlyNotes: {
        'Nov 2026': 'Unit - Hours. Find Websites for NAP Listing. Bahrain Details Pending',
      },
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 0,
        'Oct 2026': 3,
        'Nov 2026': 1,
      },
    },
    {
      id: 'work-14',
      activity: 'E Commerce images',
      count: 0,
      category: 'Marketing Deliverable',
      notes: 'Product catalog images, e-commerce assets and product mockups',
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 0,
        'Oct 2026': 37,
        'Nov 2026': 0,
      },
    },
    {
      id: 'work-15',
      activity: 'Brochure',
      count: 0,
      category: 'Design & Web',
      notes: 'Comprehensive company capabilities brochure booklet',
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 0,
        'Oct 2026': 1,
        'Nov 2026': 0,
      },
    },
    {
      id: 'work-16',
      activity: 'Product Video',
      count: 0,
      category: 'Video Production',
      notes: 'Full commercial production product showcase video',
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 0,
        'Oct 2026': 1,
        'Nov 2026': 0,
      },
    },
    {
      id: 'work-17',
      activity: 'Presentation',
      count: 0,
      category: 'Marketing Deliverable',
      notes: 'Investor / client pitch deck presentation slide deck',
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 0,
        'Oct 2026': 1,
        'Nov 2026': 0,
      },
    },
    {
      id: 'work-18',
      activity: 'Daily planner book cover',
      count: 0,
      category: 'Marketing Deliverable',
      notes: 'Custom branded planner stationery print cover design',
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 0,
        'Oct 2026': 1,
        'Nov 2026': 0,
      },
    },
    {
      id: 'work-19',
      activity: 'Trial Reels - Fleet IQ',
      count: 2,
      category: 'Video Production',
      notes: 'Educational trial reels; move to main section if they gain reach',
      customNote: 'Educational trial reels; move to main section if they gain reach',
      monthlyNotes: {
        'Nov 2026': 'Educational trial reels; move to main section if they gain reach',
      },
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 0,
        'Oct 2026': 0,
        'Nov 2026': 2,
      },
      subItems: [
        {
          id: 'sub-1794289554269-4zy1',
          title: 'How GPS Works',
          note: '',
          createdAt: '2026-11-10T05:45:54.269Z',
        },
        {
          id: 'sub-1794289560093-4dj2',
          title: 'Geo Fencing',
          note: '',
          createdAt: '2026-11-10T05:46:00.093Z',
        },
      ],
      monthlySubItems: {
        'Nov 2026': [
          {
            id: 'sub-1794289554269-4zy1',
            title: 'How GPS Works',
            note: '',
            createdAt: '2026-11-10T05:45:54.269Z',
          },
          {
            id: 'sub-1794289560093-4dj2',
            title: 'Geo Fencing',
            note: '',
            createdAt: '2026-11-10T05:46:00.093Z',
          },
        ],
      },
    },
    {
      id: 'work-20',
      activity: 'News or Awareness Reels (Incl. Malayalam & English)',
      count: 4,
      category: 'Video Production',
      notes: 'Malayalam & English awareness and news reels',
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 0,
        'Oct 2026': 0,
        'Nov 2026': 4,
      },
      subItems: [
        {
          id: 'sub-1794303051347-fgyk',
          title: 'UAE Accident News Malayalam',
          note: '',
          createdAt: '2026-11-10T09:30:51.347Z',
        },
        {
          id: 'sub-1794303060436-riav',
          title: 'UAE Accident News English',
          note: '',
          createdAt: '2026-11-10T09:31:00.436Z',
        },
        {
          id: 'sub-1794303089996-mryb',
          title: 'UAE to allow two-year car registration Malayalam',
          note: '',
          createdAt: '2026-11-10T09:31:29.996Z',
        },
        {
          id: 'sub-1794303095765-q8rb',
          title: 'UAE to allow two-year car registration English',
          note: '',
          createdAt: '2026-11-10T09:31:35.765Z',
        },
      ],
      monthlySubItems: {
        'Nov 2026': [
          {
            id: 'sub-1794303051347-fgyk',
            title: 'UAE Accident News Malayalam',
            note: '',
            createdAt: '2026-11-10T09:30:51.347Z',
          },
          {
            id: 'sub-1794303060436-riav',
            title: 'UAE Accident News English',
            note: '',
            createdAt: '2026-11-10T09:31:00.436Z',
          },
          {
            id: 'sub-1794303089996-mryb',
            title: 'UAE to allow two-year car registration Malayalam',
            note: '',
            createdAt: '2026-11-10T09:31:29.996Z',
          },
          {
            id: 'sub-1794303095765-q8rb',
            title: 'UAE to allow two-year car registration English',
            note: '',
            createdAt: '2026-11-10T09:31:35.765Z',
          },
        ],
      },
    },
    {
      id: 'work-21',
      activity: 'Ad Videos',
      count: 3,
      category: 'Video Production',
      notes: 'Product promotional ad video creatives',
      month: 'Nov 2026',
      monthlyBreakdown: {
        'Sep 2026': 0,
        'Oct 2026': 0,
        'Nov 2026': 3,
      },
      subItems: [
        {
          id: 'sub-1794289451058-qhze',
          title: 'Jumper with Dialogues',
          note: '',
          createdAt: '2026-11-10T05:44:11.058Z',
        },
        {
          id: 'sub-1794289461450-0ysp',
          title: 'Tyre inflator with Dialogues',
          note: '',
          createdAt: '2026-11-10T05:44:21.450Z',
        },
        {
          id: 'sub-1794289480699-chbc',
          title: 'Tyre inflator with voice over only',
          note: '',
          createdAt: '2026-11-10T05:44:40.699Z',
        },
      ],
      monthlySubItems: {
        'Nov 2026': [
          {
            id: 'sub-1794289451058-qhze',
            title: 'Jumper with Dialogues',
            note: '',
            createdAt: '2026-11-10T05:44:11.058Z',
          },
          {
            id: 'sub-1794289461450-0ysp',
            title: 'Tyre inflator with Dialogues',
            note: '',
            createdAt: '2026-11-10T05:44:21.450Z',
          },
          {
            id: 'sub-1794289480699-chbc',
            title: 'Tyre inflator with voice over only',
            note: '',
            createdAt: '2026-11-10T05:44:40.699Z',
          },
        ],
      },
    },
  ],

  suggestions: [
    {
      id: 'sug-1',
      sNo: 1,
      title: 'Implement a chatbot in website. atleast a button which connects to sales whatsapp',
      priority: 'High',
      status: 'Open',
      category: 'Website & Conversion',
      notes: 'Direct WhatsApp sales lead capture on website',
    },
    {
      id: 'sug-2',
      sNo: 2,
      title: 'Local language (Arabic version of website)',
      priority: 'Low',
      status: 'Open',
      category: 'Localization',
      notes: 'GCC regional localization for Arabic-speaking fleet operators',
    },
    {
      id: 'sug-3',
      sNo: 3,
      title: 'GBP Posts and ranking',
      priority: 'High',
      status: 'Open',
      category: 'Local SEO',
      notes: 'Consistent Google Business Profile posting and local search ranking optimization',
    },
  ],
  socialAudit: {
    platform: 'Instagram',
    handle: '@vzonemarketing',
    followers: null,
    following: null,
    totalPosts: 41,
    engagementRate: 0.0,
    auditScore: 72,
    checks: [
      {
        id: 'chk-1',
        label: 'Profile Bio & Value Proposition',
        status: 'passed',
        feedback: 'Clear fuel tracking positioning and corporate tagline stated.',
      },
      {
        id: 'chk-2',
        label: 'Pinned Posts Structure',
        status: 'passed',
        feedback: '1 primary brand pinned graphic published as planned.',
      },
      {
        id: 'chk-3',
        label: 'Reels & Video Output',
        status: 'passed',
        feedback: 'Strong short-form video output across Reels, Fleet IQ trials, and Ad videos.',
      },
      {
        id: 'chk-4',
        label: 'Website Banner & Campaign Alignment',
        status: 'passed',
        feedback: 'Strong volume (21 banner graphics delivered across portals).',
      },
      {
        id: 'chk-5',
        label: 'Lead Magnet in Link-in-Bio',
        status: 'pending',
        feedback: 'Fuel Monitoring eBook link pending configuration in bio button.',
      },
      {
        id: 'chk-6',
        label: 'Audience Metrics & Analytics Sync',
        status: 'pending',
        feedback: 'Follower analytics tracking pending platform credentials / manual input.',
      },
    ],
    pendingActions: [
      {
        id: 'act-1',
        task: 'Post more video/reel content to improve engagement rate on Facebook',
        priority: 'High',
        status: 'pending',
        assignedTo: 'Marketing team',
      },
    ],
  },
  workListNotes: {},
};
