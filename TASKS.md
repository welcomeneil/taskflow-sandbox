# Tasks
- [ ] **Require login passwords to be at least 12 characters** (task `c71fff53-fad6-48ed-a6b6-342fa2dfce3a`)
      Update validateLogin in src/login.js so the minimum password length is 12 instead of 8, and update the message and the existing test to match.
      Acceptance criteria:
      - validateLogin rejects passwords shorter than 12 characters
      - The existing test suite still passes
