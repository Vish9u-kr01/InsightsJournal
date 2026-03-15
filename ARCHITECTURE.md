# Architecture & Design Decisions

This document outlines the strategy for scaling InsightJournal to a production-ready global application.

## 1. Scaling to 100k Users
To support a large user base, we would transition from the current client-side prototype to a distributed serverless architecture:
- **Serverless Hosting**: Use **Firebase App Hosting** or Google Cloud Run to automatically scale compute resources based on traffic.
- **Global Database**: Migrate to **Cloud Firestore**. Its NoSQL structure and built-in sharding allow it to handle millions of concurrent users and real-time updates effortlessly.
- **CDN Strategy**: Deploy static assets via a global CDN to minimize latency for users worldwide.

## 2. Reducing LLM Costs
AI analysis is our primary operational expense. We optimize this by:
- **Model Tiering**: Defaulting to **Gemini 2.5 Flash**. It offers the best performance-to-cost ratio for text analysis and summarization.
- **Prompt Efficiency**: Engineering concise system instructions to minimize input token counts.
- **Batch Processing**: For features like "Weekly Summaries," we batch multiple entries into a single LLM call.

## 3. Caching Repeated Analysis
To prevent redundant API calls for identical or near-identical content:
- **Result Hashing**: Generate a unique hash for every entry. If the same content is submitted again, we retrieve the analysis from a **Redis** or **Firestore** cache.
- **TTL Policies**: Implement "Time-To-Live" for insights to ensure users occasionally get fresh perspectives as the AI models evolve.

## 4. Protecting Sensitive Journal Data
Privacy is the core of InsightJournal. Security measures include:
- **Robust Auth**: **Firebase Authentication** with Multi-Factor Authentication (MFA).
- **Granular Rules**: **Firestore Security Rules** ensuring that data is physically restricted to the authenticated owner.
- **Encryption at Rest**: All data is encrypted using AES-256 on Google Cloud's infrastructure.
- **E2EE (Future Path)**: Implement client-side encryption where the "master key" never leaves the user's device, ensuring even the service provider cannot read the journal plaintext.
