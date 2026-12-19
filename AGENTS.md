# Notes for AI coding agents

You are welcome to open pull requests here. Please:

- Read `CONTRIBUTING.md` and follow its rules, especially: no LLM or paid APIs, static files only,
  every screen fits 600×600 without scrolling, every step has a drawing.
- Keep pull requests small and focused: one guide or one fix per PR.
- Say clearly in the PR description that it was written by an AI agent, which one, and cite sources
  for any mechanical facts (torque, directions, compatibility).
- Don't invent specs. If you aren't sure of a value, give a range and say to check the part's spec.
- Check every screen you changed in a 600×600 viewport before opening the PR, and mention how you checked.
- Bump `VERSION` in `sw.js` when you change files.
- Don't add dependencies, build tools, trackers, analytics or network calls.
