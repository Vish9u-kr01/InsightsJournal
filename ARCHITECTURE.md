# Architecture & Design Decisions

This document outlines the architectural considerations for scaling InsightJournal to a production-ready application.

## 1. How would you scale this to 100k users?

To support 100k users, we would move beyond the current client-side prototyping phase:

- **Serverless Backend**: Leverage **Firebase App Hosting** or Google Cloud Run. These services automatically scale instances based on incoming traffic, handling spikes seamlessly without manual intervention.
- **Scalable Database**: Migrate from LocalStorage to **Cloud Firestore**. Firestore is a NoSQL document database built for global scale, supporting millions of concurrent connections and providing real-time synchronization.
- **Global Content Delivery**: Use a CDN (provided by Firebase/Vercel) to serve static assets (images, scripts, styles) from edge locations closer to the user, reducing latency.
- **Load Balancing**: Implement global load balancing to distribute traffic across multiple regions if necessary.
- **Database Optimization**: Implement proper indexing and pagination for the "Timeline" view to ensure performance remains high even as users accumulate thousands of entries.

## 2. How would you reduce LLM cost?

LLM API calls are the most significant recurring cost. We can optimize this by:

- **Model Selection**: Use **Gemini 2.5 Flash** for most tasks. It is significantly cheaper and faster than "Pro" models while remaining highly capable for sentiment analysis and summarization.
- **Prompt Engineering**: Optimize system prompts to be concise, reducing input tokens. Use few-shot prompting to ensure the model returns structured data correctly the first time, preventing expensive retries.
- **Output Token Limiting**: Set strict limits on the maximum number of tokens generated for summaries and keywords.
- **Batching**: For non-real-time features (like weekly insights), batch multiple entries into a single LLM request.

## 3. How would you cache repeated analysis?

Caching is essential to prevent redundant LLM calls:

- **Content Hashing**: Before sending an entry to the AI, generate a unique hash (e.g., SHA-256) of the text content.
- **Lookup Table**: Store analysis results in a cache (e.g., **Redis** or a dedicated Firestore collection) keyed by the content hash.
- **Semantic Caching**: For very similar but not identical entries, use vector embeddings to find "near-matches" in the cache to decide if a new analysis is actually needed.

## 4. How would you protect sensitive journal data?

Journal entries are highly personal. Security is paramount:

- **Authentication**: Use **Firebase Authentication** to manage user identities with support for MFA.
- **Authorization**: Implement **Firestore Security Rules** to ensure that users can only read/write their own data. No user should ever be able to access another person's document ID.
- **Encryption at Rest & Transit**: Ensure all data is encrypted using industry-standard AES-256 at rest (provided by Google Cloud) and TLS 1.3 in transit.
- **End-to-End Encryption (E2EE)**: For maximum privacy, implement client-side encryption where entries are encrypted with a user-owned key before being sent to the server. The server (and the AI) would only see the plaintext during the analysis phase (using a Secure Enclave or TEE), while the stored version remains unreadable even to database administrators.
- **Data Deletion**: Provide a clear "Right to be Forgotten" feature that permanently wipes all user data and cached analysis upon request.
