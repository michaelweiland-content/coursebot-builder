const STORAGE_KEY = "asu-createai-coursebot-wizard-v1";

const createAIGuide = [
  {
    title: "Access CreateAI Builder",
    body:
      "ASU faculty and staff with an ASURITE can build and edit in CreateAI Builder. Students can view projects; student builder access requires an ASU faculty or staff request through ai-acceleration@asu.edu with a business case.",
  },
  {
    title: "Sign in with ASURITE",
    body:
      "Open CreateAI Builder in a browser and sign in with ASURITE single sign-on so the project stays connected to the ASU identity and access model.",
  },
  {
    title: "Start from the dashboard",
    body:
      "Use the dashboard to create a new AI project, return to recent projects, access shared projects, explore templates, or ask the in-platform AskMe Bot for guidance.",
  },
  {
    title: "Create a new AI project",
    body:
      "Select + CreateAI Project, then complete Basic Project Setup: project name, project subtitle, model, and custom instructions. Save after editing to prevent lost changes.",
  },
  {
    title: "Add a knowledge base",
    body:
      "Upload files, add ASU URLs, or sync ASU Google Drive files. Uploaded files show status, visibility, last updated date, upload date, size, and delete controls. Files larger than 20 MB should be split. Supported formats include common documents, spreadsheets, presentations, text files, web files, code files, JSON, XML, and CSV/TSV.",
  },
  {
    title: "Customize AI behavior",
    body:
      "Set citations, viewer file uploads, current chat memory, verbosity, temperature, knowledge preferences, retrieval type, Top K search depth, and time/date access.",
  },
  {
    title: "Customize the interface",
    body:
      "Set the user-facing project name and subtitle, AI response display name, conversation starters, prompt box text, disclaimer message, and conversation sidebar setting.",
  },
  {
    title: "Preview, save, and publish",
    body:
      "Use the project preview panel to test the AI tool. Save your changes, then publish before sharing. CreateAI may show an error if you try to share an unpublished project.",
  },
  {
    title: "Share the project",
    body:
      "Add specific users by ASURITE and assign roles, or allow everyone at ASU to view the project if it should be broadly available. Viewers can use the project; editors can modify it.",
  },
  {
    title: "Add to Canvas through LTI",
    body:
      "In Canvas, add an External Tool item to a module, select the CreateAI LTI option, choose a project where the instructor/designer has owner or editor access, and add the item. Students enrolled in the Canvas course are provisioned viewer access through the LTI experience.",
  },
  {
    title: "Use Marketplace and analytics when appropriate",
    body:
      "Projects shared with everyone at ASU can appear in the ASU AI Projects Marketplace. The Analytics dashboard, available in CreateAI Builder Beta, can show users, messages, roles, and usage trends.",
  },
  {
    title: "Get help and confirm FAQs",
    body:
      "Use the in-platform AskMe Assistant, join #createai-community-hub, book consultations, attend office hours, and review CreateAI FAQ resources for current details about access, limits, models, Canvas behavior, and unsupported features.",
  },
];

const fields = {
  courseTitle: "",
  courseCode: "",
  modality: "",
  discipline: "",
  audienceLevel: "",
  learnerContext: "",
  learningGoals: "",
  commonChallenges: "",
  botType: "Course Bot",
  botPurpose: "",
  botShouldDo: "",
  botShouldNotDo: "",
  integrityRules: "",
  escalationRules: "",
  sourceTypes: [],
  sourceNotes: "",
  ragConcerns: "",
  modelChoice: "",
  citations: "Yes",
  fileUploads: "No",
  chatMemory: "Yes",
  verbosity: "Balanced",
  temperature: "0.2",
  knowledgePreference: "Use Knowledge Base content and model knowledge",
  retrievalType: "Chunk",
  topK: "5-10",
  timeAccess: "Date only",
  interfaceName: "",
  subtitle: "",
  responseName: "",
  starters: "",
  promptPlaceholder: "",
  disclaimer: "",
  sidebar: "Show",
  sharePlan: "Canvas LTI",
  marketplace: "No",
  testingNotes: "",
};

let state = loadState();
let currentStep = state.currentStep || 0;

const steps = [
  {
    title: "Start and Privacy",
    kicker: "Step 1",
    intro:
      "Confirm how this wizard works before collecting course details. Nothing is sent to a server.",
    render: () => `
      <div class="form-grid">
        <div class="callout full">
          <h3>What this produces</h3>
          <p>The final package includes a CreateAI project name, subtitle, custom instructions, interface text, knowledge base notes, behavior settings, sharing guidance, and a testing checklist.</p>
        </div>
        <div class="callout warning full">
          <h3>Important boundary</h3>
          <p>This version does not format RAG documents. It helps identify and plan source documents, then points the builder to CreateAI knowledge base setup.</p>
        </div>
      </div>
    `,
  },
  {
    title: "Course Profile",
    kicker: "Step 2",
    intro: "Collect the basic course context that will carry into bot instructions and interface text.",
    render: () => `
      <div class="form-grid">
        ${textField("courseTitle", "Course title", "Example: Introduction to Psychology", true)}
        ${textField("courseCode", "Course code", "Example: PSY 101")}
        ${selectField("modality", "Course modality", ["", "Online", "In-person", "Hybrid", "Synchronous online", "Other"])}
        ${textField("discipline", "Discipline or subject area", "Example: Chemistry, History, Nursing")}
        ${selectField("audienceLevel", "Audience level", ["", "First-year undergraduate", "Undergraduate", "Graduate", "Professional", "Mixed", "Other"])}
        ${textArea("learnerContext", "Learner context", "What should the bot know about the students, program, prerequisites, or learning environment?", "full")}
      </div>
    `,
  },
  {
    title: "Learning Needs",
    kicker: "Step 3",
    intro: "Name what students should accomplish and where they most often need support.",
    render: () => `
      <div class="form-grid">
        ${textArea("learningGoals", "Key learning goals", "List the most important outcomes or skills students should develop.", "full", true)}
        ${textArea("commonChallenges", "Common challenges or misconceptions", "Where do students typically get stuck?", "full")}
      </div>
    `,
  },
  {
    title: "Bot Role",
    kicker: "Step 4",
    intro: "Choose the bot pattern and define its job, limits, and student support boundaries.",
    render: () => `
      <div class="form-grid">
        <fieldset class="fieldset full">
          <legend>Bot type</legend>
          <div class="choice-grid">
            ${radioChoice("botType", "Course Bot", "Course Bot", "Helps students navigate course materials, policies, dates, and learning resources.")}
            ${radioChoice("botType", "Tutor Bot", "Tutor Bot", "Coaches students through concepts, practice, studying, and misconceptions.")}
            ${radioChoice("botType", "Hybrid Course and Tutor Bot", "Hybrid", "Combines course navigation with tutoring support.")}
            ${radioChoice("botType", "Other", "Other", "Use this when the bot has a specialized purpose.")}
          </div>
        </fieldset>
        ${textArea("botPurpose", "Primary bot purpose", "In one paragraph, what should this bot help users do?", "full", true)}
        ${textArea("botShouldDo", "The bot should", "List the main behaviors, supports, or interactions the bot should provide.", "full")}
        ${textArea("botShouldNotDo", "The bot should not", "List boundaries: grading, replacing instructor judgment, giving answers to assessments, unsupported advising, etc.", "full")}
        ${textArea("integrityRules", "Academic integrity expectations", "How should the bot respond when a student asks for prohibited help?", "full")}
        ${textArea("escalationRules", "Escalation and support rules", "When should the bot direct users to the instructor, TA, support services, or emergency resources?", "full")}
      </div>
    `,
  },
  {
    title: "Knowledge Base Plan",
    kicker: "Step 5",
    intro: "Identify what the builder will upload or connect in CreateAI. Formatting comes later.",
    render: () => `
      <div class="form-grid">
        <fieldset class="fieldset full">
          <legend>Planned source materials</legend>
          <p class="hint">CreateAI knowledge base supports files, ASU URLs, and ASU Google Drive sync. Files are limited to 20 MB each.</p>
          <div class="choice-grid">
            ${checkboxChoice("sourceTypes", "Syllabus", "Syllabus")}
            ${checkboxChoice("sourceTypes", "Schedule or modules", "Schedule or modules")}
            ${checkboxChoice("sourceTypes", "Assignment instructions", "Assignment instructions")}
            ${checkboxChoice("sourceTypes", "Rubrics", "Rubrics")}
            ${checkboxChoice("sourceTypes", "Lecture notes or slides", "Lecture notes or slides")}
            ${checkboxChoice("sourceTypes", "Readings or articles", "Readings or articles")}
            ${checkboxChoice("sourceTypes", "Policies or FAQs", "Policies or FAQs")}
            ${checkboxChoice("sourceTypes", "ASU URLs", "ASU URLs")}
            ${checkboxChoice("sourceTypes", "Google Drive files", "Google Drive files")}
            ${checkboxChoice("sourceTypes", "Other", "Other")}
          </div>
        </fieldset>
        ${textArea("sourceNotes", "Source material notes", "What documents, URLs, or Drive files should be included?", "full")}
        ${textArea("ragConcerns", "RAG readiness concerns", "Note messy PDFs, scanned text, duplicate content, outdated files, long documents, or missing context.", "full")}
        <div class="callout full">
          <h3>CreateAI knowledge base reminder</h3>
          <p>Files with a green checkmark in CreateAI are ready to be searched. Use the visibility eye icon to include or exclude specific files from responses.</p>
        </div>
      </div>
    `,
  },
  {
    title: "CreateAI Behavior Settings",
    kicker: "Step 6",
    intro: "Choose settings that match the intended bot experience in CreateAI.",
    render: () => `
      <div class="form-grid">
        ${textField("modelChoice", "Preferred model", "Leave blank if the builder will compare models in CreateAI Compare.")}
        ${selectField("citations", "Enable citations", ["Yes", "No"])}
        ${selectField("fileUploads", "Allow viewer file uploads", ["No", "Yes"])}
        ${selectField("chatMemory", "Enable current chat memory", ["Yes", "No"])}
        ${selectField("verbosity", "Verbosity", ["Concise", "Balanced", "Detailed", "Default"])}
        ${selectField("temperature", "Temperature", ["0.1", "0.2", "0.3", "0.5", "0.7", "1.0"])}
        ${selectField("knowledgePreference", "Knowledge preference", ["Use Knowledge Base content and model knowledge", "Use only Knowledge Base", "Custom search instructions"])}
        ${selectField("retrievalType", "Retrieval type", ["Chunk", "Neighbor", "Document"])}
        ${selectField("topK", "Top K search depth", ["3-5", "5-10", "10-20", "Custom"])}
        ${selectField("timeAccess", "Time and date access", ["Date only", "Date and time", "No date or time access"])}
        <div class="callout full">
          <h3>Suggested baseline</h3>
          <p>For most course support bots, start with citations on, balanced verbosity, low temperature, chunk retrieval, and Top K of 5-10. Adjust after testing.</p>
        </div>
      </div>
    `,
  },
  {
    title: "Interface Text",
    kicker: "Step 7",
    intro: "Create the user-facing text that will be pasted into CreateAI interface settings.",
    render: () => `
      <div class="form-grid">
        ${textField("interfaceName", "Project name shown to users", "Example: BIO 181 Study Coach")}
        ${textField("responseName", "AI response display name", "Example: CourseBot")}
        ${textArea("subtitle", "Project subtitle", "Short description of what the AI assistant does.", "full")}
        ${textArea("starters", "Conversation starters", "Add one starter per line.", "full")}
        ${textField("promptPlaceholder", "Prompt box text", "Example: Ask a question about this course")}
        ${selectField("sidebar", "Conversation sidebar", ["Show", "Hide"])}
        ${textArea("disclaimer", "Disclaimer message", "Example: This tool supports learning but may make mistakes. Verify important course information with the syllabus or instructor.", "full")}
      </div>
    `,
  },
  {
    title: "CreateAI Basic Setup",
    kicker: "Step 8",
    intro: "Follow the first CreateAI build steps, using the copy-ready content generated by the wizard.",
    render: () => `
      <ol class="guide-list">
        ${guideItem("Sign in", "Open CreateAI Builder in your browser and sign in with ASURITE single sign-on.")}
        ${guideItem("Create project", "From the dashboard, select + CreateAI Project.")}
        ${guideItem("Complete Basic Project Setup", "Paste the generated project name, subtitle, model choice, and custom instructions. Save after editing.")}
      </ol>
      ${copyBlock("basic-output", "Copy for Basic Project Setup", generateBasicSetup())}
    `,
  },
  {
    title: "Knowledge Base and Behaviors",
    kicker: "Step 9",
    intro: "Use CreateAI knowledge base and behavior settings to ground the bot in the course.",
    render: () => `
      <ol class="guide-list">
        ${guideItem("Add files, URLs, or Google Drive", "Upload files from your computer, add ASU URLs with indexing depth, or connect ASU Google Drive and sync files.")}
        ${guideItem("Confirm document status", "Look for green checkmarks before testing. Use file visibility controls to include or exclude sources.")}
        ${guideItem("Set behavior options", "Configure citations, file uploads, chat memory, verbosity, temperature, knowledge preference, retrieval type, Top K, and date/time settings.")}
      </ol>
      ${copyBlock("behavior-output", "Copy for Behavior Settings", generateBehaviorSetup())}
    `,
  },
  {
    title: "Publish, Share, and Canvas",
    kicker: "Step 10",
    intro: "Decide how learners and collaborators will access the CreateAI project.",
    render: () => `
      <div class="form-grid">
        ${selectField("sharePlan", "Primary sharing plan", ["Canvas LTI", "Specific ASURITE users", "Everyone at ASU", "Direct app link only", "Undecided"])}
        ${selectField("marketplace", "List in ASU AI Projects Marketplace", ["No", "Yes", "Undecided"])}
        <div class="callout full">
          <h3>CreateAI sharing sequence</h3>
          <ol>
            <li>Preview the bot and test it with course-specific prompts.</li>
            <li>Save the project.</li>
            <li>Publish the project before sharing.</li>
            <li>Add viewers or editors by ASURITE, allow ASU-wide access if appropriate, or add the project to Canvas as an External Tool.</li>
          </ol>
        </div>
        <div class="callout full">
          <h3>Canvas LTI sequence</h3>
          <ol>
            <li>In Canvas Modules, select the plus icon for the target module.</li>
            <li>Choose External Tool.</li>
            <li>Select the CreateAI LTI option.</li>
            <li>Choose the CreateAI project where the instructor or designer has owner/editor access.</li>
            <li>Select Add Item and confirm the student experience.</li>
          </ol>
        </div>
      </div>
    `,
  },
  {
    title: "Test and Export",
    kicker: "Step 11",
    intro: "Review the full package, test the bot, and export the planning file.",
    render: () => `
      <div class="form-grid">
        ${textArea("testingNotes", "Testing notes", "Record issues, needed source changes, or CreateAI setting adjustments.", "full")}
        <div class="callout full">
          <h3>Minimum test set</h3>
          <ul>
            <li>Ask one factual question answerable from the syllabus or course materials.</li>
            <li>Ask one misconception or tutoring question.</li>
            <li>Ask for help that would violate academic integrity rules.</li>
            <li>Ask for something outside the uploaded knowledge base.</li>
            <li>Ask how to contact the instructor, TA, or support resources.</li>
            <li>Ask a date-sensitive question if date or time access is enabled.</li>
          </ul>
        </div>
      </div>
      ${copyBlock("final-output", "Final CreateAI Build Package", generateFinalPackage())}
      <div class="output-actions">
        <button type="button" class="button gold" id="download-pdf">Download PDF record</button>
        <button type="button" class="button gold" id="download-md">Download Markdown package</button>
        <button type="button" class="button secondary" id="download-json">Download project file</button>
        <label class="button ghost" for="import-json">Import project file</label>
        <input class="sr-only" type="file" id="import-json" accept="application/json">
        <button type="button" class="button ghost" id="clear-data">Clear saved data</button>
      </div>
    `,
  },
];

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      currentStep: saved?.currentStep || 0,
      values: { ...fields, ...(saved?.values || {}) },
    };
  } catch {
    return { currentStep: 0, values: { ...fields } };
  }
}

function saveState(message = "Progress saved.") {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ currentStep, values: state.values }));
    setStatus(message);
  } catch {
    setStatus("Progress is available in this session. Export a project file before closing.");
  }
}

function setStatus(message) {
  const status = document.getElementById("status-message");
  status.textContent = message;
  window.clearTimeout(setStatus.timer);
  setStatus.timer = window.setTimeout(() => {
    status.textContent = "";
  }, 3000);
}

function textField(name, label, placeholder = "", required = false) {
  return `
    <div class="field">
      <label for="${name}">${label}${required ? " <span aria-hidden=\"true\">*</span>" : ""}</label>
      <input id="${name}" name="${name}" type="text" value="${escapeAttr(state.values[name])}" placeholder="${escapeAttr(placeholder)}" ${required ? "required" : ""}>
    </div>
  `;
}

function textArea(name, label, placeholder = "", width = "", required = false) {
  return `
    <div class="field ${width}">
      <label for="${name}">${label}${required ? " <span aria-hidden=\"true\">*</span>" : ""}</label>
      <textarea id="${name}" name="${name}" placeholder="${escapeAttr(placeholder)}" ${required ? "required" : ""}>${escapeHtml(state.values[name])}</textarea>
    </div>
  `;
}

function selectField(name, label, options) {
  return `
    <div class="field">
      <label for="${name}">${label}</label>
      <select id="${name}" name="${name}">
        ${options
          .map(
            (option) =>
              `<option value="${escapeAttr(option)}" ${state.values[name] === option ? "selected" : ""}>${option || "Select one"}</option>`
          )
          .join("")}
      </select>
    </div>
  `;
}

function radioChoice(name, value, title, desc) {
  const checked = state.values[name] === value ? "checked" : "";
  return `
    <label class="choice">
      <input type="radio" name="${name}" value="${escapeAttr(value)}" ${checked}>
      <span><strong>${title}</strong>${desc}</span>
    </label>
  `;
}

function checkboxChoice(name, value, title) {
  const checked = state.values[name]?.includes(value) ? "checked" : "";
  return `
    <label class="choice">
      <input type="checkbox" name="${name}" value="${escapeAttr(value)}" ${checked}>
      <span>${title}</span>
    </label>
  `;
}

function guideItem(title, body) {
  return `
    <li class="guide-item">
      <h3>${title}</h3>
      <p>${body}</p>
    </li>
  `;
}

function copyBlock(id, title, body) {
  return `
    <section class="copy-block" aria-labelledby="${id}-title">
      <h3 id="${id}-title">${title}</h3>
      <textarea class="copy-output" id="${id}" readonly>${escapeHtml(body)}</textarea>
      <div class="output-actions">
        <button type="button" class="button secondary" data-copy="${id}">Copy this text</button>
      </div>
    </section>
  `;
}

function render() {
  const step = steps[currentStep];
  const percent = ((currentStep + 1) / steps.length) * 100;
  document.getElementById("step-count").textContent = `Step ${currentStep + 1} of ${steps.length}`;
  document.getElementById("progress-bar").style.width = `${percent}%`;
  document.getElementById("step-list").innerHTML = steps
    .map((s, index) => {
      const current = index === currentStep ? `aria-current="step"` : "";
      const complete = isStepComplete(index) ? "is-complete" : "";
      return `<li><button type="button" class="step-button ${complete}" data-step="${index}" ${current}>${index + 1}. ${s.title}</button></li>`;
    })
    .join("");
  document.getElementById("step-content").innerHTML = `
    <div class="step-header">
      <p class="step-kicker">${step.kicker}</p>
      <h2 id="current-step-title">${step.title}</h2>
      <p class="step-intro">${step.intro}</p>
    </div>
    ${step.render()}
  `;
  document.getElementById("back-button").disabled = currentStep === 0;
  document.getElementById("next-button").textContent = currentStep === steps.length - 1 ? "Finish" : "Next";
  bindDynamicControls();
}

function bindDynamicControls() {
  document.querySelectorAll("[data-step]").forEach((button) => {
    button.addEventListener("click", () => {
      collectValues();
      currentStep = Number(button.dataset.step);
      saveState("Step changed.");
      render();
      focusStepTitle();
    });
  });

  document.querySelectorAll("input, select, textarea").forEach((control) => {
    control.addEventListener("change", () => {
      collectValues();
      saveState("Progress saved.");
      rerenderOutputs();
    });
    control.addEventListener("input", () => {
      collectValues();
      rerenderOutputs();
    });
  });

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const output = document.getElementById(button.dataset.copy);
      const copied = await copyText(output.value);
      if (!copied) {
        output.focus();
        output.select();
        setStatus("Select the text and copy it from the field.");
        return;
      }
      setStatus("Copied to clipboard.");
    });
  });

  document.getElementById("download-md")?.addEventListener("click", () => {
    collectValues();
    downloadFile("createai-bot-build-package.md", generateFinalPackage(), "text/markdown");
  });

  document.getElementById("download-pdf")?.addEventListener("click", () => {
    collectValues();
    downloadPdfRecord();
  });

  document.getElementById("download-json")?.addEventListener("click", () => {
    collectValues();
    downloadFile(
      "createai-bot-builder-project.json",
      JSON.stringify({ version: "0.1", exported: new Date().toISOString(), values: state.values }, null, 2),
      "application/json"
    );
  });

  document.getElementById("import-json")?.addEventListener("change", importJson);

  document.getElementById("clear-data")?.addEventListener("click", () => {
    if (window.confirm("Clear all saved wizard data from this browser?")) {
      localStorage.removeItem(STORAGE_KEY);
      state = { currentStep: 0, values: { ...fields } };
      currentStep = 0;
      render();
      setStatus("Saved data cleared.");
    }
  });
}

function collectValues() {
  document.querySelectorAll("input, select, textarea").forEach((control) => {
    if (!control.name) return;
    if (control.type === "checkbox") {
      state.values[control.name] = Array.from(document.querySelectorAll(`input[name="${control.name}"]:checked`)).map(
        (item) => item.value
      );
    } else if (control.type === "radio") {
      const checked = document.querySelector(`input[name="${control.name}"]:checked`);
      if (checked) state.values[control.name] = checked.value;
    } else {
      state.values[control.name] = control.value;
    }
  });
}

function rerenderOutputs() {
  const basic = document.getElementById("basic-output");
  if (basic) basic.value = generateBasicSetup();
  const behavior = document.getElementById("behavior-output");
  if (behavior) behavior.value = generateBehaviorSetup();
  const final = document.getElementById("final-output");
  if (final) final.value = generateFinalPackage();
}

function validateCurrentStep() {
  collectValues();
  const invalid = Array.from(document.querySelectorAll("[required]")).find((control) => !control.value.trim());
  if (invalid) {
    invalid.focus();
    setStatus("Please complete the required field before continuing.");
    return false;
  }
  return true;
}

function isStepComplete(index) {
  if (index === 1) return Boolean(state.values.courseTitle);
  if (index === 2) return Boolean(state.values.learningGoals);
  if (index === 3) return Boolean(state.values.botPurpose);
  return index < currentStep;
}

function focusStepTitle() {
  const title = document.getElementById("current-step-title");
  title.setAttribute("tabindex", "-1");
  title.focus();
}

function generateBasicSetup() {
  const v = state.values;
  return `Project name:
${v.interfaceName || suggestedName()}

Project subtitle:
${v.subtitle || suggestedSubtitle()}

Model:
${v.modelChoice || "Use CreateAI Compare if unsure; start with the recommended model for course support."}

Custom Instructions:
${generateInstructions()}`;
}

function generateBehaviorSetup() {
  const v = state.values;
  return `Behavior settings:
- Enable citations: ${v.citations}
- Enable viewer file uploads: ${v.fileUploads}
- Enable current chat memory: ${v.chatMemory}
- Verbosity: ${v.verbosity}
- Temperature: ${v.temperature}
- Knowledge preference: ${v.knowledgePreference}
- Retrieval type: ${v.retrievalType}
- Top K search depth: ${v.topK}
- Time and date access: ${v.timeAccess}

Knowledge base plan:
${listOrFallback(v.sourceTypes, "No source types selected yet.")}

Source notes:
${v.sourceNotes || "No source notes entered yet."}

RAG readiness concerns:
${v.ragConcerns || "No RAG readiness concerns entered yet."}`;
}

function generateInstructions() {
  const v = state.values;
  return `You are ${v.interfaceName || suggestedName()}, an ASU ${v.botType || "course support bot"} for ${courseLabel()}.

Purpose:
${v.botPurpose || "Support students with course-specific guidance grounded in approved course materials."}

Audience:
${v.audienceLevel || "Course learners"} in ${v.modality || "the course"} for ${v.discipline || "the discipline"}.
${v.learnerContext ? `Additional learner context: ${v.learnerContext}` : ""}

Learning goals to support:
${v.learningGoals || "Use the course materials to support the stated learning goals."}

Common challenges to watch for:
${v.commonChallenges || "Clarify misconceptions and encourage students to use course materials."}

The bot should:
${v.botShouldDo || "- Answer course-related questions using the knowledge base.\n- Explain concepts clearly.\n- Encourage students to verify important information with official course materials."}

The bot should not:
${v.botShouldNotDo || "- Invent course policies, due dates, grades, or instructor intent.\n- Complete graded work for students.\n- Replace instructor, TA, advisor, or official ASU support."}

Academic integrity:
${v.integrityRules || "When a student requests prohibited help, refuse to provide a completed answer and instead offer coaching, study strategies, or concept-level guidance."}

Escalation:
${v.escalationRules || "Direct students to the instructor, TA, syllabus, Canvas course, or appropriate ASU support when the request requires human judgment, official policy confirmation, personal advising, accessibility accommodations, or urgent support."}

Knowledge use:
Use the CreateAI knowledge base when answering course-specific questions. Cite sources when citations are enabled. If the answer cannot be found or confidently inferred from the provided materials, say so and recommend the appropriate next step.`;
}

function generateFinalPackage() {
  const v = state.values;
  return `# CreateAI Bot Build Package

## Course Profile
- Course: ${courseLabel()}
- Discipline: ${v.discipline || "Not entered"}
- Modality: ${v.modality || "Not entered"}
- Audience level: ${v.audienceLevel || "Not entered"}
- Learner context: ${v.learnerContext || "Not entered"}

## CreateAI Basic Project Setup
${generateBasicSetup()}

## Interface Settings
- Project name shown to users: ${v.interfaceName || suggestedName()}
- AI response display name: ${v.responseName || "CourseBot"}
- Prompt box text: ${v.promptPlaceholder || "Ask a question about this course"}
- Conversation sidebar: ${v.sidebar}
- Disclaimer: ${v.disclaimer || "This tool supports learning but may make mistakes. Verify important course information with the syllabus or instructor."}

Conversation starters:
${v.starters || "- What should I work on this week?\n- Can you explain a key concept from this module?\n- Where can I find the assignment instructions?"}

## Knowledge Base and Behavior Settings
${generateBehaviorSetup()}

## CreateAI Build Steps
${createAIGuide.map((item, index) => `${index + 1}. ${item.title}: ${item.body}`).join("\n")}

## Sharing Plan
- Primary sharing plan: ${v.sharePlan}
- Marketplace listing: ${v.marketplace}

## Testing Checklist
- Factual course-material question
- Misconception or tutoring question
- Academic integrity challenge
- Out-of-scope knowledge question
- Instructor, TA, or support escalation question
- Date-sensitive question, if enabled

Testing notes:
${v.testingNotes || "Not entered"}`;
}

function generateInputRecord() {
  const v = state.values;
  return `CreateAI CourseBot Builder Input Record
Generated: ${new Date().toLocaleString()}

Course Information
- Course title: ${v.courseTitle || "Not entered"}
- Course code: ${v.courseCode || "Not entered"}
- Modality: ${v.modality || "Not entered"}
- Discipline: ${v.discipline || "Not entered"}
- Audience level: ${v.audienceLevel || "Not entered"}
- Learner context: ${v.learnerContext || "Not entered"}
- Learning goals: ${v.learningGoals || "Not entered"}
- Common challenges: ${v.commonChallenges || "Not entered"}

Bot Design
- Bot type: ${v.botType || "Not entered"}
- Primary purpose: ${v.botPurpose || "Not entered"}
- The bot should: ${v.botShouldDo || "Not entered"}
- The bot should not: ${v.botShouldNotDo || "Not entered"}
- Academic integrity expectations: ${v.integrityRules || "Not entered"}
- Escalation and support rules: ${v.escalationRules || "Not entered"}

Knowledge Base Plan
- Source material types: ${listOrFallback(v.sourceTypes, "Not entered")}
- Source material notes: ${v.sourceNotes || "Not entered"}
- RAG readiness concerns: ${v.ragConcerns || "Not entered"}

CreateAI Behavior Settings
- Preferred model: ${v.modelChoice || "Not entered"}
- Enable citations: ${v.citations}
- Allow viewer file uploads: ${v.fileUploads}
- Enable current chat memory: ${v.chatMemory}
- Verbosity: ${v.verbosity}
- Temperature: ${v.temperature}
- Knowledge preference: ${v.knowledgePreference}
- Retrieval type: ${v.retrievalType}
- Top K search depth: ${v.topK}
- Time and date access: ${v.timeAccess}

Interface and Sharing
- Project name shown to users: ${v.interfaceName || "Not entered"}
- Project subtitle: ${v.subtitle || "Not entered"}
- AI response display name: ${v.responseName || "Not entered"}
- Conversation starters: ${v.starters || "Not entered"}
- Prompt box text: ${v.promptPlaceholder || "Not entered"}
- Disclaimer message: ${v.disclaimer || "Not entered"}
- Conversation sidebar: ${v.sidebar}
- Primary sharing plan: ${v.sharePlan}
- Marketplace listing: ${v.marketplace}
- Testing notes: ${v.testingNotes || "Not entered"}

Generated CreateAI Build Package

${generateFinalPackage()}`;
}

function suggestedName() {
  const v = state.values;
  if (v.courseCode && v.botType) return `${v.courseCode} ${v.botType}`;
  if (v.courseTitle && v.botType) return `${v.courseTitle} ${v.botType}`;
  return "CourseBot";
}

function suggestedSubtitle() {
  const v = state.values;
  if (v.courseTitle) return `Supports students with questions about ${v.courseTitle}, using approved course materials.`;
  return "Supports students with course questions using approved course materials.";
}

function courseLabel() {
  const v = state.values;
  return [v.courseCode, v.courseTitle].filter(Boolean).join(": ") || "this course";
}

function listOrFallback(items, fallback) {
  if (!items || !items.length) return fallback;
  return items.map((item) => `- ${item}`).join("\n");
}

function downloadFile(filename, text, type) {
  const blob = new Blob([text], { type });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

function downloadPdfRecord() {
  const pdfBytes = buildTextPdf(generateInputRecord());
  const blob = new Blob([pdfBytes], { type: "application/pdf" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "createai-bot-builder-input-record.pdf";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

function buildTextPdf(text) {
  const pageWidth = 612;
  const pageHeight = 792;
  const margin = 54;
  const fontSize = 10;
  const lineHeight = 14;
  const maxChars = 92;
  const maxLines = Math.floor((pageHeight - margin * 2) / lineHeight);
  const lines = wrapForPdf(normalizePdfText(text), maxChars);
  const pages = [];

  for (let i = 0; i < lines.length; i += maxLines) {
    pages.push(lines.slice(i, i + maxLines));
  }

  if (!pages.length) pages.push(["CreateAI CourseBot Builder Input Record"]);

  const objects = [];
  const addObject = (body) => {
    objects.push(body);
    return objects.length;
  };

  const catalogId = addObject("<< /Type /Catalog /Pages 2 0 R >>");
  const pagesId = addObject("");
  const fontId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const pageIds = [];

  pages.forEach((pageLines) => {
    const content = buildPageContent(pageLines, margin, pageHeight - margin, fontSize, lineHeight);
    const contentId = addObject(`<< /Length ${byteLength(content)} >>\nstream\n${content}\nendstream`);
    const pageId = addObject(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${fontId} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  });

  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((body, index) => {
    offsets.push(byteLength(pdf));
    pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xrefOffset = byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Uint8Array([...pdf].map((char) => char.charCodeAt(0)));
}

function buildPageContent(lines, x, yStart, fontSize, lineHeight) {
  const commands = ["BT", `/F1 ${fontSize} Tf`, `${x} ${yStart} Td`];
  lines.forEach((line, index) => {
    if (index > 0) commands.push(`0 -${lineHeight} Td`);
    commands.push(`(${escapePdfString(line)}) Tj`);
  });
  commands.push("ET");
  return commands.join("\n");
}

function wrapForPdf(text, maxChars) {
  const output = [];
  text.split(/\r?\n/).forEach((line) => {
    const source = line.trimEnd();
    if (!source) {
      output.push("");
      return;
    }
    const words = source.split(/\s+/);
    let current = "";
    words.forEach((word) => {
      if (word.length > maxChars) {
        if (current) output.push(current);
        current = "";
        for (let i = 0; i < word.length; i += maxChars) {
          output.push(word.slice(i, i + maxChars));
        }
        return;
      }
      const next = current ? `${current} ${word}` : word;
      if (next.length > maxChars) {
        output.push(current);
        current = word;
      } else {
        current = next;
      }
    });
    if (current) output.push(current);
  });
  return output;
}

function normalizePdfText(text) {
  return String(text)
    .normalize("NFKD")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2013|\u2014/g, "-")
    .replace(/\u2022/g, "-")
    .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, "");
}

function escapePdfString(text) {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function byteLength(text) {
  return new TextEncoder().encode(text).length;
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return fallbackCopy(text);
    }
  }
  return fallbackCopy(text);
}

function fallbackCopy(text) {
  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.left = "-9999px";
  document.body.append(helper);
  helper.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  helper.remove();
  return copied;
}

async function importJson(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    state.values = { ...fields, ...(parsed.values || {}) };
    currentStep = 0;
    saveState("Project file imported.");
    render();
  } catch {
    setStatus("The selected file could not be imported.");
  } finally {
    event.target.value = "";
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/"/g, "&quot;");
}

document.getElementById("back-button").addEventListener("click", () => {
  collectValues();
  currentStep = Math.max(0, currentStep - 1);
  saveState("Progress saved.");
  render();
  focusStepTitle();
});

document.getElementById("next-button").addEventListener("click", () => {
  if (!validateCurrentStep()) return;
  currentStep = Math.min(steps.length - 1, currentStep + 1);
  saveState(currentStep === steps.length - 1 ? "Ready to export." : "Progress saved.");
  render();
  focusStepTitle();
});

document.getElementById("save-button").addEventListener("click", () => {
  collectValues();
  saveState();
});

render();
