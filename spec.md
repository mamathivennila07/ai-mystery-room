Below is a comprehensive Spec-Driven Development (SDD) Specification Document for your AI Mystery Room project.

This is designed to be the Single Source of Truth (SSOT) for OpenAI Codex. Codex should use this document as the primary reference when designing, developing, testing, and implementing the entire website.

I've structured it like a professional software product specification, covering frontend, backend, database, Gemini AI integration, investigation generation, game logic, APIs, UI/UX, security, and acceptance criteria.

# AI MYSTERY ROOM

## Software Requirements Specification (SRS) & Single Source of Truth

**Development Methodology:** Spec-Driven Development (SDD)\
**Project Type:** AI-Powered Interactive Mystery Investigation Web Application\
**Technology Stack:** MERN Stack + Google Gemini AI\
**Document Version:** 1.0\
**Status:** Initial Development Specification

---

# 1. PROJECT OVERVIEW

## 1.1 Project Description

AI Mystery Room is an interactive, AI-powered mystery investigation web application where users become investigators and solve fictional mystery cases using AI-generated evidence.

The application allows users to submit a short scenario, story, or mystery idea. Based on the submitted description, the backend uses Google Gemini AI to generate a complete fictional investigation.

The AI creates a mystery case containing:

- A fictional crime or mysterious incident.
- A list of suspects.
- A hidden culprit.
- Character backgrounds and relationships.
- Motives and possible opportunities.
- Investigation evidence.
- Witness statements.
- WhatsApp-style conversations.
- Images and visual clues.
- CCTV-style recordings or simulated footage.
- A final solution with an explanation.

Users investigate the case by examining the available evidence, identifying contradictions, connecting clues, and selecting the person they believe is responsible.

After submitting their answer, users receive a result explaining whether their selection was correct, along with the actual culprit and the reasoning behind the investigation.

**Core Concept:**

User Story → AI Mystery Generation → Investigation → Evidence Analysis → Culprit Selection → Result & Explanation.

## 1.2 Project Vision

To transform ordinary storytelling into an interactive investigation experience where users can experience the role of a detective and solve unique mysteries generated dynamically by AI.

## 1.3 Main Objectives

1. Allow users to create mystery investigations from their own story ideas.
2. Generate unique fictional investigation cases using Gemini AI.
3. Automatically generate suspects, motives, clues, and evidence.
4. Present evidence through realistic-looking digital investigation interfaces.
5. Encourage logical reasoning and critical thinking.
6. Allow users to identify the culprit based on collected evidence.
7. Provide explanations and investigation summaries after completion.
8. Maintain user investigation history and performance.

---

# 2. TECHNOLOGY STACK

## 2.1 Frontend

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React Icons

## 2.2 Backend

- Node.js
- Express.js
- REST API architecture
- JWT Authentication
- bcrypt.js for password hashing
- Gemini API integration

## 2.3 Database

- MongoDB
- Mongoose ODM

## 2.4 Artificial Intelligence

- Google Gemini API
- Gemini for mystery scenario generation
- Gemini for suspect and character creation
- Gemini for investigation evidence generation
- Gemini for image prompt generation
- Gemini for investigation consistency validation

## 2.5 Additional Services

- Google Gemini API for AI generation.
- Cloudinary or equivalent image storage service for generated images.
- Local storage for temporary frontend preferences.
- Environment variables for API credentials.

**Important:** Gemini API keys must only be accessed from the backend. Never expose API keys in frontend code.

---

# 3. USER ROLES

The initial application will support one primary user role.

## 3.1 Investigator (User)

The investigator can:

- Register and log in.
- Create a mystery using a custom scenario.
- Select mystery difficulty.
- Generate an investigation.
- Explore suspects.
- View evidence.
- Read conversations.
- Examine images.
- Watch simulated CCTV evidence.
- Review witness statements.
- Select a culprit.
- Submit an investigation.
- View the final explanation.
- Access previous investigations.
- Delete their investigation history.

An administrator dashboard is not required in Version 1.0.

---

# 4. APPLICATION WORKFLOW

## 4.1 Complete User Journey

1. User opens the website.
2. User registers or logs into their account.
3. User reaches the dashboard.
4. User clicks Create New Mystery.
5. User enters a scenario or story.
6. User selects the difficulty level.
7. User submits the scenario.
8. Backend sends the request to Gemini.
9. Gemini generates the investigation data.
10. Backend validates and stores the generated investigation.
11. User enters the Mystery Investigation Room.
12. User explores the case overview.
13. User investigates all available suspects.
14. User examines evidence.
15. User reviews digital conversations, images, and CCTV-style evidence.
16. User connects clues and identifies contradictions.
17. User selects the suspected culprit.
18. User submits the final answer.
19. Backend evaluates the selected culprit.
20. User receives the investigation result.
21. User can view the complete case explanation.
22. User can return to the dashboard or create another mystery.

---

# 5. FUNCTIONAL REQUIREMENTS

## 5.1 Authentication Module

The application must provide secure authentication.

### Features

- User registration.
- User login.
- User logout.
- Password hashing.
- JWT-based authentication.
- Protected dashboard routes.
- User-specific investigation history.

### Registration Fields

- Full Name
- Email Address
- Password
- Confirm Password

### Login Fields

- Email Address
- Password

### Requirements

- Email must be unique.
- Password must be securely hashed using bcrypt.
- JWT must be verified for protected backend routes.
- Users must only access their own private investigations.

## 5.2 Dashboard Module

The dashboard is the main workspace after authentication.

### Dashboard Components

1. Welcome section.
2. Create New Mystery button.
3. Total investigations.
4. Completed investigations.
5. Recent investigations.
6. Investigation success rate.
7. Continue Investigation section.
8. User profile and logout.

### Investigation Cards

Each card should display:

- Mystery title.
- Mystery category.
- Difficulty level.
- Creation date.
- Investigation status.
- Number of suspects.
- Continue or View Result button.

## 5.3 Mystery Creation Module

This is the primary entry point for creating an investigation.

### User Input

The user must be able to enter:

- Mystery scenario or story description.
- Mystery title (optional).
- Difficulty level.
- Optional preferred setting or location.

### Difficulty Levels

**Easy**

- 3 suspects.
- 5 evidence items.
- 1 hidden culprit.
- Straightforward clues.
- Limited contradictions.

**Medium**

- 4 suspects.
- 8 evidence items.
- 1 hidden culprit.
- Multiple connected clues.
- Contradictory statements.

**Hard**

- 5 suspects.
- 12 evidence items.
- 1 hidden culprit.
- Complex relationships.
- Multiple misleading clues.
- More challenging deductions.

The difficulty controls the complexity of the investigation, not whether the solution is logically valid.

### Generation Requirements

When the user clicks Generate Mystery:

1. Validate the scenario.
2. Send the scenario to the backend.
3. Backend calls Gemini.
4. Gemini generates the complete case.
5. Backend validates the response.
6. Backend stores the investigation.
7. Frontend redirects to the investigation room.

Display a loading screen with messages such as:

- Analyzing your scenario...
- Identifying possible suspects...
- Building the investigation...
- Generating evidence...
- Preparing your mystery room...

The user must not see the hidden culprit or final solution during investigation.

---

# 6. AI MYSTERY GENERATION ENGINE

## 6.1 Core AI Responsibilities

Gemini is the central intelligence behind the mystery generation system.

It must generate a complete, internally consistent fictional investigation from the user's scenario.

### AI Generation Components

1. Mystery title.
2. Incident description.
3. Case background.
4. Incident timeline.
5. Suspect profiles.
6. Suspect relationships.
7. Suspect motives.
8. Alibis.
9. Witness statements.
10. Evidence items.
11. Digital conversations.
12. Visual evidence descriptions.
13. CCTV-style evidence.
14. Hidden culprit.
15. Investigation logic.
16. Final explanation.

## 6.2 Suspect Generation

Each mystery must contain the number of suspects specified by the selected difficulty.

Each suspect must include:

- Unique suspect ID.
- Full name.
- Age.
- Occupation.
- Profile description.
- Relationship with the victim or incident.
- Possible motive.
- Alibi.
- Suspicious behaviour.
- Publicly available background information.

Each suspect must have a distinct personality and believable background.

The actual culprit must be one of the generated suspects.

## 6.3 Evidence Generation

The AI must create multiple types of evidence.

### Evidence Type A: WhatsApp-Style Messages

Generate fictional chat conversations.

Each conversation should include:

- Sender name.
- Receiver name.
- Message content.
- Timestamp.
- Message delivery/read indicators where appropriate.
- Conversation context.

Example:

Person A: Where were you last night?

Person B: I was at home. I didn't go anywhere.

Person A: But someone saw you near the building.

These conversations must contain useful information, possible contradictions, or misleading details.

### Evidence Type B: Images

The system should generate fictional visual evidence.

Examples:

- A suspicious object.
- A damaged room.
- A missing item.
- A photograph containing a hidden clue.
- An object belonging to a suspect.

**Implementation:**

Gemini should generate an image description or image-generation prompt.

An image-generation service must then generate the actual image. Gemini text output alone must not be treated as a generated image.

Store the generated image using Cloudinary or an equivalent storage provider.

### Evidence Type C: CCTV-Style Recordings

The system should generate simulated CCTV evidence.

Each CCTV item should contain:

- Camera ID.
- Camera location.
- Recording date.
- Recording timestamp.
- Duration.
- Scene description.
- Visible people.
- Important observations.
- Investigation relevance.

For Version 1.0, CCTV can be represented through generated images, simulated video clips, or a sequence of timestamped frames.

Do not claim that generated footage is real CCTV footage.

### Evidence Type D: Witness Statements

Each witness statement should contain:

- Witness name.
- Statement date.
- Statement time.
- Description of what they observed.
- Related suspect.
- Potential inconsistencies.

### Evidence Type E: Physical Evidence

Examples:

- Fingerprint report (fictional).
- Handwritten note.
- Receipt.
- Key.
- Broken object.
- Missing document.
- Unusual item.

These must be clearly identified as fictional investigation materials.

## 6.4 AI Consistency Rules

This is one of the most important parts of the application.

Gemini must follow these rules:

1. Exactly one culprit must exist in every standard investigation.
2. The culprit must always belong to the suspect list.
3. Every suspect must have a unique ID.
4. Every evidence item must have a unique ID.
5. The final solution must be supported by evidence.
6. Evidence timestamps must follow a consistent timeline.
7. Statements must not contradict established facts without a deliberate narrative reason.
8. The mystery must have enough evidence to identify the culprit.
9. Misleading evidence must not make the actual solution impossible.
10. No evidence should reveal the culprit directly before the user submits an answer.
11. The solution and culprit must remain hidden from the frontend until evaluation.
12. Every generated investigation must be validated before being published.

If the generated response is invalid, the backend should attempt a controlled regeneration or correction. It must not publish an incomplete case.

---

# 7. MYSTERY INVESTIGATION ROOM

This is the core gameplay interface.

The design should resemble a professional detective investigation workspace.

## 7.1 Main Layout

The investigation room should contain:

**Top Navigation**

- Mystery title.
- Case ID.
- Difficulty.
- Investigation progress.
- Exit investigation button.

**Left Sidebar**

- Case Overview.
- Suspects.
- Evidence Board.
- Messages.
- Images.
- CCTV.
- Witness Statements.
- Timeline.

**Main Content Area**

- Displays the selected investigation section.
- Displays evidence details.
- Allows users to examine clues.

**Right Panel**

- Investigation notes.
- Selected clues.
- Suspect comparison.
- Culprit selection.

The layout must be responsive for desktop, tablet, and mobile.

## 7.2 Case Overview

Display:

- Mystery title.
- Incident summary.
- Location.
- Date and time.
- Victim or affected person.
- Case background.
- Initial investigation objective.

Do not display the actual culprit.

## 7.3 Suspect Profiles

Each suspect must have a dedicated profile card.

Display:

- Profile image or generated avatar.
- Name.
- Age.
- Occupation.
- Relationship.
- Background.
- Possible motive.
- Alibi.

The interface should allow users to compare suspects.

## 7.4 Evidence Board

Users should be able to explore evidence through an interactive evidence board.

Evidence cards must show:

- Evidence ID.
- Evidence title.
- Evidence category.
- Short description.
- Discovery timestamp.
- Related suspect (when applicable).
- Investigation status.

Users can click an evidence card to view its complete details.

## 7.5 Digital Message Viewer

Create a WhatsApp-inspired chat interface.

Features:

- Contact information.
- Message bubbles.
- Timestamps.
- Sender and receiver distinction.
- Conversation history.

The interface should resemble a messaging application but must be labelled as simulated fictional evidence, not an actual WhatsApp integration or real conversation.

## 7.6 Image Evidence Viewer

Users must be able to:

- View generated images.
- Zoom into images.
- Read image descriptions.
- Identify visual clues.

## 7.7 CCTV Viewer

Users must be able to:

- View simulated footage.
- Play and pause supported clips.
- Review timestamps.
- Read camera descriptions.
- Identify suspicious movements.

## 7.8 Investigation Timeline

Display the important events in chronological order.

Each event should include:

- Timestamp.
- Event description.
- Related suspect.
- Related evidence.

This allows investigators to identify timeline inconsistencies.

## 7.9 Investigation Notes

Users should be able to create private investigation notes.

Features:

- Add notes.
- Edit notes.
- Delete notes.
- Save notes automatically.

Notes must be associated with the relevant investigation and user.

---

# 8. CULPRIT SELECTION & RESULT MODULE

## 8.1 Culprit Selection

At the end of the investigation, the user must select one suspect.

Display all suspects as selectable cards.

Each card should contain:

- Suspect photograph/avatar.
- Suspect name.
- Short description.
- Selection indicator.

The user must confirm their selection before submission.

## 8.2 Answer Evaluation

The backend compares the selected suspect ID with the stored actual culprit ID.

If they match:

- Investigation status becomes completed.
- Result becomes Correct.
- Score is calculated.
- Success message is displayed.

If they do not match:

- Investigation status becomes completed.
- Result becomes Incorrect.
- The actual culprit is revealed.
- The correct explanation is displayed.

Users should only be allowed to submit one final answer per investigation in Version 1.0.

## 8.3 Result Page

The result page should display:

- Investigation title.
- Selected suspect.
- Actual culprit.
- Correct/Incorrect status.
- Score.
- Total evidence examined.
- Investigation duration, if tracked.
- Complete mystery explanation.
- Key evidence that identifies the culprit.
- Explanation of misleading clues.
- Final case conclusion.

Provide a Create New Mystery and Return to Dashboard option.

---

# 9. SCORING SYSTEM

The initial scoring system should be simple and transparent.

| Achievement                 | Points |
| --------------------------- | ------ |
| Correct culprit selection   | 100    |
| Incorrect culprit selection | 0      |

Optional future enhancements:

- Evidence discovery points.
- Correct contradiction identification.
- Investigation efficiency.
- Difficulty-based bonus.
- Investigation ranking.

The score should be stored in MongoDB.

---

# 10. DATABASE DESIGN

Use MongoDB with Mongoose.

## 10.1 User Collection

Fields:

- \_id
- name
- email
- password
- createdAt
- updatedAt

## 10.2 Investigation Collection

Fields:

- \_id
- userId
- caseTitle
- scenario
- category
- difficulty
- incidentDescription
- location
- incidentDate
- victim
- suspects[]
- evidence[]
- timeline[]
- status
- createdAt
- updatedAt

## 10.3 Suspect Object

Fields:

- suspectId
- name
- age
- occupation
- profileDescription
- relationship
- motive
- alibi
- suspiciousBehaviour
- imageUrl

## 10.4 Evidence Object

Fields:

- evidenceId
- title
- type
- description
- content
- imageUrl
- videoUrl
- timestamp
- relatedSuspectIds[]
- investigationRelevance
- metadata

The content structure should depend on the evidence type.

## 10.5 Solution Object

Fields:

- culpritId
- explanation
- keyEvidenceIds[]
- motive
- opportunity
- method
- finalConclusion

**Security requirement:** The solution object must be protected from ordinary investigation API responses. It must never be sent to the browser before final answer submission.

## 10.6 UserAnswer Collection

Fields:

- \_id
- userId
- investigationId
- selectedSuspectId
- actualSuspectId (server-side only)
- isCorrect
- score
- submittedAt

## 10.7 InvestigationNotes Collection

Fields:

- \_id
- userId
- investigationId
- content
- createdAt
- updatedAt

---

# 11. BACKEND API DESIGN

Base URL:

`/api`

## 11.1 Authentication APIs

| Method | Endpoint       | Purpose          |
| ------ | -------------- | ---------------- |
| POST   | /auth/register | Register user    |
| POST   | /auth/login    | Login user       |
| GET    | /auth/me       | Get current user |

## 11.2 Investigation APIs

| Method | Endpoint                 | Purpose                            |
| ------ | ------------------------ | ---------------------------------- |
| POST   | /investigations/generate | Generate new mystery               |
| GET    | /investigations          | Get user's investigations          |
| GET    | /investigations/         | Get investigation details          |
| DELETE | /investigations/         | Delete investigation               |
| POST   | /investigations//submit  | Submit culprit selection           |
| GET    | /investigations//result  | Get completed investigation result |

## 11.3 Notes APIs

| Method | Endpoint                | Purpose     |
| ------ | ----------------------- | ----------- |
| GET    | /investigations//notes  | Get notes   |
| POST   | /investigations//notes  | Create note |
| PUT    | /investigations//notes/ | Update note |
| DELETE | /investigations//notes/ | Delete note |

## 11.4 API Requirements

- All protected APIs must require JWT authentication.
- Users must only access investigations they own.
- Validate all incoming data.
- Return consistent JSON responses.
- Use appropriate HTTP status codes.
- Handle missing investigations.
- Handle invalid suspect IDs.
- Prevent duplicate final submissions.
- Never expose passwords, JWT secrets, or hidden solutions.

---

# 12. GEMINI AI INTEGRATION ARCHITECTURE

The Gemini integration must be implemented on the backend.

## 12.1 AI Generation Flow

User Input → Express Controller → Gemini Service → Structured JSON Response → Validation → MongoDB → Frontend.

## 12.2 AI Service Responsibilities

Create a separate AI service module responsible for:

- Calling the Gemini API.
- Building system instructions.
- Passing scenario and difficulty.
- Requesting structured JSON.
- Handling malformed responses.
- Handling API failures.
- Validating generated mystery data.
- Returning validated investigation data.

Suggested backend file:

`backend/services/geminiService.js`

## 12.3 Expected AI Output Structure

The AI should return structured JSON following this conceptual schema:

```
{
  "caseTitle": "The Midnight Disappearance",
  "difficulty": "medium",
  "incidentDescription": "A mysterious incident...",
  "location": "Rosewood Mansion",
  "victim": {
    "name": "Daniel",
    "description": "..."
  },
  "suspects": [
    {
      "suspectId": "S001",
      "name": "Alex",
      "age": 32,
      "occupation": "Business Owner",
      "relationship": "Business Partner",
      "motive": "...",
      "alibi": "..."
    }
  ],
  "evidence": [
    {
      "evidenceId": "E001",
      "title": "Suspicious Conversation",
      "type": "message",
      "description": "...",
      "timestamp": "...",
      "content": {}
    }
  ],
  "timeline": [],
  "solution": {
    "culpritId": "S001",
    "explanation": "...",
    "keyEvidenceIds": ["E001"],
    "motive": "...",
    "opportunity": "...",
    "method": "...",
    "finalConclusion": "..."
  }
}
```

This is an illustrative schema. The actual implementation must define and enforce a complete JSON schema with the required fields for every evidence type.

## 12.4 AI Prompt Engineering

The system prompt must instruct Gemini to:

- Act as a professional fictional mystery writer.
- Create engaging and logically solvable investigations.
- Generate suspects with believable motives.
- Generate evidence that connects to the final solution.
- Maintain chronological consistency.
- Include plausible misleading evidence.
- Avoid revealing the culprit in public case information.
- Return structured JSON only.
- Follow the requested difficulty.
- Ensure exactly one culprit.

Use server-side validation as the final authority. Do not trust the AI to guarantee consistency.

---

# 13. FRONTEND PAGE STRUCTURE

The following pages must be implemented.

| Page                 | Route                  | Purpose                |
| -------------------- | ---------------------- | ---------------------- |
| Landing Page         | /                      | Project introduction   |
| Register             | /register              | User registration      |
| Login                | /login                 | User authentication    |
| Dashboard            | /dashboard             | Investigation overview |
| Create Mystery       | /create-mystery        | Scenario submission    |
| Generation           | /generating/           | AI generation status   |
| Investigation Room   | /investigation/        | Main investigation     |
| Investigation Result | /investigation//result | Final result           |
| Profile              | /profile               | User information       |

## 13.1 Landing Page

Include:

- Attractive hero section.
- Project introduction.
- How It Works section.
- Features section.
- Example mystery preview.
- Get Started button.
- Login/Register links.

## 13.2 Visual Design Direction

The overall theme should resemble a premium detective investigation environment.

**Design style:**

- Dark detective theme.
- Charcoal and deep navy backgrounds.
- Muted gold highlights.
- Red accents for suspicious information.
- Glass-style evidence cards.
- Subtle shadows.
- Professional typography.

**Suggested visual elements:**

- Evidence boards.
- Investigation folders.
- Case files.
- Digital documents.
- CCTV frames.
- Timeline indicators.
- Suspect profile cards.

Avoid excessive animations and unnecessary visual clutter.

---

# 14. PROJECT FOLDER STRUCTURE

Use a clean, modular MERN architecture.

```
ai-mystery-room/
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── dashboard/
│   │   │   ├── investigation/
│   │   │   ├── evidence/
│   │   │   └── suspects/
│   │   │
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── index.html
│   └── package.json
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── investigationController.js
│   │   └── notesController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── validationMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Investigation.js
│   │   ├── UserAnswer.js
│   │   └── InvestigationNote.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── investigationRoutes.js
│   │   └── notesRoutes.js
│   │
│   ├── services/
│   │   ├── geminiService.js
│   │   ├── mysteryGenerator.js
│   │   ├── evidenceGenerator.js
│   │   ├── mysteryValidator.js
│   │   └── storageService.js
│   │
│   ├── utils/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── specs/
│   ├── SPEC.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── API.md
│   ├── AI_GENERATION.md
│   └── ACCEPTANCE_CRITERIA.md
│
├── .gitignore
└── README.md
```

The root `SPEC.md` must contain or link to the approved requirements. The detailed specification files must remain consistent with this document.

---

# 15. SECURITY REQUIREMENTS

1. Store passwords using bcrypt hashing.
2. Use JWT authentication.
3. Keep Gemini API keys in backend environment variables.
4. Never expose the Gemini API key in frontend JavaScript.
5. Validate user input.
6. Protect all user-specific routes.
7. Prevent users from accessing another user's investigation.
8. Protect hidden culprit and solution data.
9. Sanitize user-generated content.
10. Apply API rate limiting.
11. Handle AI API errors securely.
12. Limit scenario input length.
13. Validate uploaded or generated media.
14. Restrict media file types and sizes.
15. Never execute AI-generated code or arbitrary instructions.
16. Treat user-submitted scenarios as untrusted content.

## 15.1 Fictional Content Requirements

All investigations must be clearly identified as fictional.

The application must not:

- Present generated conversations as real WhatsApp messages.
- Present simulated CCTV as authentic security recordings.
- Claim generated images are genuine crime-scene photographs.
- Encourage users to investigate or accuse real individuals.
- Generate real personal data as evidence.

Use fictional characters, fictional identities, and fictional locations wherever practical.

---

# 16. ERROR HANDLING

The application must handle:

| Error                     | Expected Behaviour            |
| ------------------------- | ----------------------------- |
| Invalid login             | Display authentication error  |
| Duplicate email           | Display registration error    |
| Empty scenario            | Prevent submission            |
| Invalid scenario          | Request a valid mystery idea  |
| Gemini API failure        | Display retry option          |
| Invalid Gemini JSON       | Validate and retry generation |
| Database failure          | Display service error         |
| Investigation not found   | Show 404 page                 |
| Unauthorized access       | Redirect or return 401        |
| Invalid suspect selection | Reject submission             |
| Duplicate answer          | Reject repeated submission    |
| Missing media             | Show fallback placeholder     |

All backend errors must be logged without exposing secrets or sensitive information.

---

# 17. NON-FUNCTIONAL REQUIREMENTS

## Performance

- Normal frontend navigation should feel responsive.
- AI generation must support asynchronous loading.
- Long-running generation must not block the server.
- Use appropriate loading and error states.
- Images and videos should be optimized.

## Reliability

- Store completed investigations in MongoDB.
- Preserve generated investigation data.
- Avoid losing a case during page refresh.
- Validate all generated cases before saving them as playable.

## Scalability

- Separate AI generation logic from controllers.
- Use reusable React components.
- Keep database schemas modular.
- Design media storage independently from investigation records.

## Usability

- Provide simple navigation.
- Make evidence easy to understand.
- Maintain a consistent interface.
- Support desktop, tablet, and mobile.

---

# 18. TESTING REQUIREMENTS

## Authentication Testing

- Register with valid information.
- Register with duplicate email.
- Login with valid credentials.
- Login with incorrect password.
- Access protected routes without authentication.

## Mystery Generation Testing

- Generate mystery using a short scenario.
- Generate mystery using a detailed scenario.
- Generate Easy, Medium, and Hard cases.
- Verify suspect count.
- Verify evidence count.
- Verify exactly one culprit.
- Verify the culprit belongs to the suspect list.
- Verify evidence supports the final solution.
- Verify invalid AI output is rejected.

## Investigation Testing

- View suspect details.
- Open each evidence type.
- View message conversations.
- View image evidence.
- Play supported simulated video.
- Navigate the timeline.
- Add and edit notes.
- Refresh the page without losing progress.

## Result Testing

- Select the correct culprit.
- Select an incorrect culprit.
- Verify score calculation.
- Verify explanation.
- Verify the solution is not accessible before submission.
- Verify duplicate submissions are rejected.

---

# 19. ACCEPTANCE CRITERIA

The project will be considered successfully implemented when all the following conditions are satisfied.

### Authentication

- User can register.
- User can log in and log out.
- Protected pages require authentication.

### Mystery Generation

- User can submit a custom scenario.
- User can choose difficulty.
- Gemini generates a complete investigation.
- Generated cases contain the required number of suspects.
- Generated cases contain the required number of evidence items.
- Exactly one hidden culprit exists.
- The generated investigation passes consistency validation.

### Evidence

- WhatsApp-style conversations are displayed.
- Generated images can be viewed.
- CCTV-style evidence can be examined.
- Witness statements are available.
- Physical evidence is displayed.
- Investigation timeline works.

### Investigation

- User can examine suspects.
- User can examine evidence.
- User can create investigation notes.
- User can select a culprit.

### Results

- Correct answers are evaluated correctly.
- Incorrect answers are evaluated correctly.
- Final explanation is displayed.
- Hidden solution is protected before submission.
- Investigation history is saved.

### Technical

- React frontend works.
- Express backend works.
- MongoDB integration works.
- Gemini integration works.
- All APIs are tested.
- Responsive layout works.
- Environment variables are configured securely.

---

# 20. DEVELOPMENT PHASES

Development must follow the order below.

**Phase 1 – Project Setup**

- Create MERN project.
- Configure frontend and backend.
- Configure MongoDB.
- Establish API communication.

**Phase 2 – Authentication**

- Create registration and login.
- Implement JWT authentication.
- Implement protected routes.

**Phase 3 – Dashboard and UI**

- Create landing page.
- Create dashboard.
- Create mystery creation form.
- Implement responsive design.

**Phase 4 – Gemini Integration**

- Connect Gemini API.
- Implement mystery generation prompts.
- Generate suspects and evidence.
- Validate AI-generated cases.

**Phase 5 – Investigation Room**

- Implement suspect profiles.
- Implement evidence board.
- Implement messages viewer.
- Implement image viewer.
- Implement CCTV viewer.
- Implement timeline.

**Phase 6 – Game Logic**

- Implement culprit selection.
- Implement answer evaluation.
- Implement scoring.
- Implement final explanation.

**Phase 7 – Database and History**

- Persist investigations.
- Persist user answers.
- Implement notes.
- Implement investigation history.

**Phase 8 – Testing and Deployment**

- Test complete user journey.
- Fix frontend and backend issues.
- Test Gemini failures.
- Configure production environment.
- Deploy frontend and backend.

---

# 21. VERSION 1.0 SCOPE

The following features are mandatory for the first release:

1. User authentication.
2. Dashboard.
3. Custom scenario submission.
4. Easy, Medium, and Hard difficulty.
5. Gemini-powered mystery generation.
6. Suspect generation.
7. Evidence generation.
8. WhatsApp-style messages.
9. Generated image evidence.
10. Simulated CCTV evidence.
11. Witness statements.
12. Investigation timeline.
13. Evidence board.
14. Culprit selection.
15. Correct/incorrect result.
16. Final solution explanation.
17. Investigation history.
18. Responsive interface.

## 21.1 Future Enhancements (Not Required in Version 1.0)

- Multiplayer investigations.
- Real-time collaborative investigation.
- Leaderboards.
- Daily mystery challenges.
- Timed investigation mode.
- Advanced detective scoring.
- User-created custom suspect profiles.
- Voice-based evidence.
- More advanced AI-generated video.
- Shareable mystery challenges.

Do not implement future enhancements before all mandatory Version 1.0 features are complete.

---

# 22. CODEX DEVELOPMENT INSTRUCTIONS

This section defines how Codex must use this specification.

## 22.1 Single Source of Truth

This document is the primary authority for project requirements.

Codex must:

1. Read this complete specification before writing code.
2. Understand the complete application workflow.
3. Follow the defined technology stack.
4. Follow the database structure.
5. Follow the API contracts.
6. Follow the AI generation requirements.
7. Follow all security requirements.
8. Implement the application phase by phase.
9. Avoid adding unrelated features.
10. Avoid changing approved requirements without explicit approval.

## 22.2 Spec-Driven Development Rules

- Do not start by generating the entire application in one unstructured step.
- First establish the project architecture.
- Implement one development phase at a time.
- Verify each phase before moving to the next.
- Create reusable components.
- Avoid duplicate code.
- Keep frontend and backend responsibilities separate.
- Use consistent naming conventions.
- Maintain clear error handling.
- Never hardcode API keys.
- Never expose the actual culprit during investigation.
- Do not use placeholder data as if it were AI-generated production data.
- Do not create fake integrations that appear functional but are not connected.

## 22.3 Completion Requirements

After implementing each phase, Codex must report:

1. Files created.
2. Files modified.
3. Features implemented.
4. Dependencies installed.
5. Commands required to run.
6. Tests performed.
7. Errors remaining.
8. Requirements not yet implemented.

If a requirement cannot be implemented as specified, Codex must explain the limitation instead of silently replacing the requirement.

## 22.4 Change Management

If any requirement changes:

1. Update the relevant specification.
2. Check dependencies and affected modules.
3. Update database/API contracts if necessary.
4. Update acceptance criteria.
5. Implement the approved change.
6. Verify existing functionality remains intact.

Do not allow implementation decisions to silently contradict this specification.

---

# 23. FINAL PRODUCT DEFINITION

AI Mystery Room is a MERN-based, AI-powered fictional investigation platform that transforms user-provided stories into interactive mystery-solving experiences.

Users become investigators, explore AI-generated suspects and evidence, analyze fictional conversations and visual clues, identify contradictions, and select the culprit.

Google Gemini powers the mystery generation and reasoning structure, while MongoDB stores investigations, user progress, and results.

The final product must deliver a complete end-to-end experience:

**Create a Mystery → Generate an Investigation → Examine Evidence → Investigate Suspects → Identify the Culprit → Reveal the Truth.**

**This specification defines the mandatory functional, technical, architectural, security, and quality requirements for AI Mystery Room Version 1.0. All development decisions must remain aligned with this document.**

## Important implementation decisions

Before Codex starts, there are three architectural decisions worth highlighting:

1\. Separate the hidden solution: Never send the culprit ID or solution object to the frontend before the user submits their answer. Otherwise, users can inspect browser network responses and discover the answer.

2\. Gemini versus image generation: Gemini can create image prompts and evidence descriptions, but actual image creation requires a separate image-generation capability or service. The architecture above accounts for this.

3\. Make every mystery solvable: AI-generated cases must pass automated consistency checks before users can play them. A visually impressive mystery with contradictory or insufficient clues is not a successful product.

Recommended Codex starting instruction: Use this specification as the source of truth. First analyze the requirements, create the project architecture and implementation plan, and then build Phase 1. Do not skip phases or implement the entire application in one step.