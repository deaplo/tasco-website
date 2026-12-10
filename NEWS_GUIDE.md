# Tasco news workflow

For every Tasco application update that is actually shipped, publish a report on `/news/` by adding a `NewsPost` to `src/config/news.ts`.

Each report should include:

- The shipped version, release title, and publication label/date.
- A short summary and a list of verified changes.
- Relevant games and compatibility notes. Name specific titles only after checking them.
- Relevant apps and workflows, without implying app-specific optimization unless it is implemented and verified.
- Known limitations, platform requirements, and the matching download link.

Keep the newest shipped version marked as `latest`. Do not publish roadmap proposals as released features. Update the news entry in the same website change as the app release report, then build and verify the `/news/` page before deployment.

