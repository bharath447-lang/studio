# **App Name**: SourceMind AI

## Core Features:

- Secure User Authentication: Allow users to create accounts and securely log in using email/password or Google Auth, ensuring private, sandboxed accounts.
- Notebook Management: Enable users to create, rename, and delete notebooks, each serving as a dedicated workspace for a specific set of documents.
- Document Upload and Processing: Allow users to upload .pdf and .txt files. Process uploaded documents by extracting text, chunking it into semantically meaningful segments, and converting it into vector embeddings using Google's text-embedding-004 model.
- Vector Storage: Store the vector embeddings in a vector database like ChromaDB, linking each vector to its source document and page number for efficient retrieval.
- RAG-Powered Chat Interface: Provide a chat interface where users can ask questions about their documents. Implement Retrieval-Augmented Generation (RAG) using Gemini 1.5 Pro. The tool builds a prompt including the user's query and retrieved text chunks from the Vector DB.
- Grounded Responses and Citations: Display AI-generated answers in the chat interface with clear citations linking directly to the source documents used to generate the answer.
- Real-time Feedback and Iteration: Implement a system for users to provide feedback on the quality and relevance of AI responses, allowing the AI tool to iteratively improve over time.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5), chosen for its association with knowledge, intelligence, and trustworthiness, crucial for a research tool. This conveys a sense of professionalism and reliability.
- Background color: Light, desaturated blue (#E8EAF6). This provides a clean and non-distracting backdrop that's easy on the eyes, promoting focus during research sessions.
- Accent color: Violet (#9575CD), complementing the primary blue. It highlights key interactive elements without overpowering the interface, aligning with a sophisticated aesthetic.
- Headline font: 'Space Grotesk' sans-serif, chosen for its techy and modern feel, best for headlines and short amounts of text, while 'Inter' (sans-serif) is used for longer text passages.
- Use minimalist icons to represent document types, notebook actions, and citation markers. Ensure icons are consistent and easily recognizable to aid usability.
- Implement a clean, intuitive layout with a clear separation between notebook management, the chat interface, and settings. Prioritize readability with sufficient white space and consistent alignment.
- Subtle animations can enhance the user experience by providing visual feedback for actions like uploading documents, generating responses, or navigating between notebooks.