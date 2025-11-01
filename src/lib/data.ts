import { placeholderImages } from './placeholder-images';

export type User = {
  name: string;
  email: string;
  avatarUrl: string;
};

export type Document = {
  id: string;
  name: string;
  type: 'pdf' | 'txt';
  createdAt: string;
};

export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: { sourceId: string; passage: string }[];
  timestamp: string;
};

export type Notebook = {
  id: string;
  name: string;
  createdAt: string;
  documents: Document[];
  messages: Message[];
};

export const mockUser: User = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: placeholderImages.get('user-avatar')?.imageUrl || '',
};

export const mockNotebooks: Notebook[] = [
  {
    id: 'nb-1',
    name: 'E-Cell Business Plan Q3',
    createdAt: '2024-07-28',
    documents: [
      { id: 'doc-1', name: 'Project_Alpha_Report.pdf', type: 'pdf', createdAt: '2024-07-28' },
      { id: 'doc-2', name: 'Market_Research_Summary.txt', type: 'txt', createdAt: '2024-07-28' },
      { id: 'doc-3', name: 'Competitor_Analysis.pdf', type: 'pdf', createdAt: '2024-07-29' },
    ],
    messages: [
      {
        id: 'msg-1',
        role: 'user',
        content: "What was the conclusion of the 'Alpha' report?",
        timestamp: '2024-07-29T10:00:00Z',
      },
      {
        id: 'msg-2',
        role: 'assistant',
        content: "The 'Alpha' report concluded that the new marketing strategy resulted in a 25% increase in user engagement, but did not significantly impact conversion rates [1]. Further A/B testing on the checkout flow is recommended.",
        citations: [
          { sourceId: 'doc-1', passage: '...while engagement saw a 25% uplift, conversion rates remained statistically flat. We recommend further A/B testing on the checkout flow to address this bottleneck.' }
        ],
        timestamp: '2024-07-29T10:00:05Z',
      },
       {
        id: 'msg-3',
        role: 'user',
        content: "Summarize the key findings from the market research.",
        timestamp: '2024-07-29T10:02:00Z',
      },
    ],
  },
  {
    id: 'nb-2',
    name: 'Academic Research - ML',
    createdAt: '2024-07-27',
    documents: [
      { id: 'doc-4', name: 'Attention_Is_All_You_Need.pdf', type: 'pdf', createdAt: '2024-07-27' },
    ],
    messages: [],
  },
  {
    id: 'nb-3',
    name: 'Class Notes - CS101',
    createdAt: '2024-07-26',
    documents: [],
    messages: [],
  },
];
