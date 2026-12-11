// =====================================================================
//  PROJECTS DATA  -  the single source of truth for the Projects section
//  and every project detail page.
//
//  HOW TO ADD A PROJECT: copy one object below, change `slug` (must be
//  unique, lowercase, no spaces) and fill in the fields. The card, the
//  detail page, the workflow diagram and the Previous/Next buttons all
//  update automatically. To remove a project, delete its object.
//
//  RULES I FOLLOWED:
//   * Text written as [ADD: ...] is a placeholder for information only you
//     can provide. Nothing here is a measured result.
//   * `impact.metrics` is empty on purpose. Add { label, value, note } only
//     for numbers you have actually measured.
//   * Please review company-internal details (system names, vendors,
//     process rules) with your employer before publishing this site.
//
//  `visual` picks the generated thumbnail: 'files' | 'model' | 'dashboard' | 'shield' | 'compress'
//  `image` (optional) overrides it with your own thumbnail (import it at the top).
//  Workflow `stage` must be one of: input, processing, logic, implementation, output
// =====================================================================

export const projects = [
  {
    slug: 'attrition-early-warning',
    title: 'Attrition Early Warning System',
    tagline: 'Spotting attrition risk early enough for HR to act.',
    summary:
      'A machine learning model that predicts which employees are at risk of leaving, built so HR and leaders can intervene before a resignation arrives.',
    tags: ['Machine learning', 'Python', 'People analytics', 'Prediction'],
    visual: 'model',
    image: '',
    highlights: [
      'Predicts attrition risk ahead of resignation',
      'Built for HR and business leaders to act on',
      '[ADD: one more highlight, e.g. model type or output]',
    ],
    overview: {
      purpose: 'Give HR and leadership an early signal of attrition risk so retention conversations can start sooner.',
      problem: 'Attrition is usually noticed once a resignation is submitted, when the options to retain someone are limited.',
      objectives: [
        'Predict employees at higher risk of leaving',
        '[ADD: objective, e.g. identify the main drivers of risk]',
        '[ADD: objective, e.g. deliver results in a form HR can use]',
      ],
      audience: 'HR business partners and business leaders. [ADD: confirm who receives the output]',
    },
    problemIdentification: [
      'Losing people is expensive and disruptive, and the warning signs are spread across different data sources that nobody reads together.',
      '[ADD: describe the specific situation at your organisation that led to this project, in your own words]',
    ],
    architecture: {
      summary: '[ADD: one or two sentences on how the system fits together, from data to prediction to delivery]',
      components: [
        { name: 'Data preparation', detail: '[ADD: which HR data sources are combined and how they are cleaned]' },
        { name: 'Model', detail: '[ADD: algorithm(s) used, how it was trained and validated]' },
        { name: 'Delivery', detail: '[ADD: how predictions reach HR, e.g. report, dashboard or file]' },
      ],
      stack: [
        { group: 'Language', items: ['Python'] },
        { group: 'Modelling', items: ['[ADD: libraries, e.g. scikit-learn]'] },
        { group: 'Delivery', items: ['[ADD: tool]'] },
      ],
      decisions: [
        { title: '[ADD: a key decision]', detail: '[ADD: why you chose it, e.g. model choice, handling of class imbalance, evaluation metric]' },
      ],
    },
    workflow: [
      { stage: 'input', title: 'Collect HR data', detail: '[ADD: data sources and time period]' },
      { stage: 'processing', title: 'Clean and engineer features', detail: '[ADD: key cleaning steps and features]' },
      { stage: 'logic', title: 'Train and validate model', detail: '[ADD: algorithm, validation method, how risk is scored]' },
      { stage: 'implementation', title: 'Generate predictions', detail: '[ADD: how and how often predictions are produced]' },
      { stage: 'output', title: 'Share with HR', detail: '[ADD: what HR receives and what they do with it]' },
    ],
    impact: {
      solved: 'Attrition discovered too late to act on.',
      operational: '[ADD: how HR changed the way it works because of the predictions]',
      efficiency: '[ADD: effort or cost saved, if known]',
      productivity: '[ADD: effect on HR or manager productivity, if known]',
      decisions: 'Retention decisions can be based on a risk signal rather than on a resignation letter.',
      scalability: '[ADD: how the approach extends to more teams or more data]',
      metrics: [], // [ADD: model performance or business outcomes, only real figures]
    },
    links: {
      github: 'https://github.com/your-github-username/attrition-early-warning',
      demo: '',
      docs: '',
    },
  },

  {
    slug: 'leadership-dashboard',
    title: 'Leadership Dashboard',
    tagline: 'One clear view of people metrics for senior decision makers.',
    summary:
      'A Power BI dashboard for leadership that brings people metrics together in one place so reviews rely on a shared, current view.',
    tags: ['Power BI', 'Reporting', 'Data modelling', 'Business intelligence'],
    visual: 'dashboard',
    image: '',
    highlights: [
      'Built in Power BI for leadership review',
      'One shared view of people metrics',
      '[ADD: one more highlight, e.g. refresh method]',
    ],
    overview: {
      purpose: 'Give leaders a single, trusted view of people metrics for regular reviews.',
      problem: 'Without a shared dashboard, metrics live in separate reports and each review starts with reconciling numbers.',
      objectives: [
        'Bring key people metrics into one view',
        '[ADD: objective, e.g. standardise metric definitions]',
        '[ADD: objective, e.g. enable drill-down by business unit]',
      ],
      audience: 'Business and HR leadership. [ADD: confirm audience]',
    },
    problemIdentification: [
      'Leaders need to see the state of the workforce quickly and trust that the number they see is the number everyone else sees.',
      '[ADD: describe the reporting situation that led to this dashboard]',
    ],
    architecture: {
      summary: '[ADD: how data flows from source systems into the Power BI report]',
      components: [
        { name: 'Data sources', detail: '[ADD: which systems or files feed the dashboard]' },
        { name: 'Data model', detail: '[ADD: tables, relationships and measures]' },
        { name: 'Report', detail: '[ADD: pages, key visuals and filters]' },
      ],
      stack: [
        { group: 'Reporting', items: ['Power BI'] },
        { group: 'Data preparation', items: ['[ADD: Power Query, Excel, SQL, etc.]'] },
      ],
      decisions: [
        { title: '[ADD: a key decision]', detail: '[ADD: why, e.g. metric definitions, refresh approach, level of detail]' },
      ],
    },
    workflow: [
      { stage: 'input', title: 'Gather source data', detail: '[ADD: systems and files used]' },
      { stage: 'processing', title: 'Clean and model', detail: '[ADD: transformations and data model]' },
      { stage: 'logic', title: 'Define metrics', detail: '[ADD: how key measures are calculated]' },
      { stage: 'implementation', title: 'Build and publish report', detail: '[ADD: how the report is built, shared and refreshed]' },
      { stage: 'output', title: 'Leadership review', detail: '[ADD: how leaders use it in reviews]' },
    ],
    impact: {
      solved: 'Scattered people metrics and time spent reconciling numbers before decisions.',
      operational: '[ADD: how reporting changed, e.g. fewer manual reports]',
      efficiency: '[ADD: reporting time saved, if known]',
      productivity: '[ADD: effect on the reporting team, if known]',
      decisions: 'Leaders look at one shared view instead of several versions of the truth.',
      scalability: '[ADD: how new metrics or business units can be added]',
      metrics: [],
    },
    links: {
      github: 'https://github.com/your-github-username/leadership-dashboard',
      demo: '',
      docs: '',
    },
  },

  {
    slug: 'ats-automation',
    title: 'ATS Automation',
    tagline: 'Candidate documents, converted and uploaded to the right place automatically.',
    summary:
      'A Python application that watches for new candidate folders, converts every document to PDF, maps each one to the correct row in the applicant tracking system and uploads it with browser automation.',
    tags: ['Python', 'Playwright', 'Document processing', 'Automation'],
    visual: 'files',
    image: '',
    highlights: [
      'Continuous folder monitoring, no restart needed',
      'Rules map each document name to the correct ATS row',
      'Files with no matching row still get uploaded',
    ],
    overview: {
      purpose:
        'Remove the manual work of converting, grouping and uploading candidate documents to the applicant tracking system (ATS).',
      problem:
        'Each candidate folder holds many documents, and every one must reach the correct field in the ATS. Done by hand this is repetitive, slow and easy to get wrong.',
      objectives: [
        'Convert every file in a candidate folder to PDF',
        'Route each document to the correct ATS row using its file name',
        'Merge and zip documents where a row expects a single package (for example payslips and qualification documents)',
        'Upload every file; anything without a matching row goes to the "Other" row',
        'Process new folders continuously, never reprocess finished ones, and keep the ATS session logged in',
        'Move originals to an "Original Files" folder once done',
      ],
      audience: 'HR and hiring operations teams who prepare candidate documents for the ATS.',
    },
    problemIdentification: [
      'Candidate documents arrive as folders of mixed formats: identity proofs, payslips, bank statements, offer letters, academic certificates and deviation approvals.',
      'The ATS expects each type in a specific row, and some rows need several files combined into one package. Choosing the right row for each file, many times a day, is exactly the kind of rule-based work that people do inconsistently and software does consistently.',
      'The cost of a mistake is real: a document in the wrong row or a file that is skipped has to be found and fixed later.',
    ],
    architecture: {
      summary:
        'Three cooperating modules: a processor that prepares documents, an uploader that drives the ATS in a browser, and a desktop interface that starts, stops and shows what is happening.',
      components: [
        { name: 'processor.py', detail: 'Converts files to PDF, merges payslips, builds the zip packages and applies the document-name rules.' },
        { name: 'ats_uploader.py', detail: 'Uses Playwright to keep one logged-in ATS session and upload each prepared file into its row.' },
        { name: 'UI.py', detail: 'Desktop interface to select the watched folder and control the run.' },
      ],
      stack: [
        { group: 'Language', items: ['Python'] },
        { group: 'Browser automation', items: ['Playwright (sync API)'] },
        { group: 'Documents', items: ['PDF conversion and merging', 'Zip packaging'] },
        { group: 'Interface', items: ['Desktop dashboard (UI.py)'] },
      ],
      decisions: [
        { title: 'File names drive routing', detail: 'Files follow the pattern BAF<id>_<Document Name>.ext, so the document name alone decides the ATS row. Rules are explicit and easy to extend.' },
        { title: 'Nothing is dropped', detail: 'A file with no matching row is uploaded to the "Other" row, so every document reaches the ATS.' },
        { title: 'One persistent browser session', detail: 'The ATS stays logged in, which avoids repeated sign-ins and speeds up each upload.' },
      ],
    },
    workflow: [
      { stage: 'input', title: 'Candidate folder appears', detail: 'HR adds a folder of documents. The application is watching the parent folder and picks it up without a restart.' },
      { stage: 'processing', title: 'Convert and package', detail: 'Every file becomes a PDF. Payslips are merged first, then grouped with related documents into zip packages where the ATS expects them.' },
      { stage: 'logic', title: 'Map documents to rows', detail: 'The document name in each file name selects the ATS row. Qualification documents also produce a combined zip. Anything unmatched is routed to "Other".' },
      { stage: 'implementation', title: 'Upload with Playwright', detail: 'The logged-in browser session uploads each prepared file into its row for that candidate.' },
      { stage: 'output', title: 'Archive and record', detail: 'Originals move to "Original Files" and the candidate is marked as processed so it is not handled twice.' },
    ],
    impact: {
      solved: 'Manual, repetitive and error-prone preparation and upload of candidate documents to the ATS.',
      operational: 'One consistent set of routing rules replaces judgement calls made file by file; new folders are processed continuously.',
      efficiency: 'Conversion, packaging and upload run unattended. [ADD: time per candidate before and after, once you have timed it]',
      productivity: 'HR team members spend their time on candidates instead of on file handling. [ADD: team size or volume handled, if you want to state it]',
      decisions: 'A complete, correctly placed document set is available in the ATS sooner, so hiring decisions are not waiting on admin.',
      scalability: 'Adding a new document type means adding a rule, and the folder watcher handles any number of candidates over time.',
      metrics: [], // [ADD: { label: 'Candidates processed', value: '...', note: '...' } - only real numbers]
    },
    links: {
      github: 'https://github.com/your-github-username/ats-automation',
      demo: '',
      docs: '',
    },
  },

  {
    slug: 'criminal-record-automation',
    title: 'Criminal Record Automation',
    tagline: 'Candidate background checks submitted and filed with far less manual effort.',
    summary:
      'A Python tool that takes candidate IDs from a tracker spreadsheet, submits them to the chosen verification vendor, collects the reports and files each one in the HR document system.',
    tags: ['Python', 'Excel', 'Browser automation', 'Desktop dashboard'],
    visual: 'shield',
    image: '',
    highlights: [
      'Reads candidate IDs straight from the tracker',
      'One dashboard for every vendor, with a live log',
      'Produces an Excel check of what was uploaded',
    ],
    overview: {
      purpose: 'Automate the end-to-end handling of criminal record verification reports for candidates.',
      problem:
        'Verification involves several vendors, each with its own site and login, and every resulting report must be downloaded, named correctly and uploaded to the right employee record.',
      objectives: [
        'Select candidates from the tracker and extract their IDs automatically',
        'Submit the IDs to the chosen vendor',
        'Download the vendor reports once ready',
        'Upload each report to the correct employee record using the required file naming',
        'Produce an Excel check showing which files were uploaded',
      ],
      audience: 'HR operations teams managing candidate verification.',
    },
    problemIdentification: [
      'Candidates are tracked in a spreadsheet, vendors work on their own portals, and reports return as zipped batches with one PDF per candidate.',
      'Moving IDs into a vendor site, waiting for the reports, then renaming and uploading each PDF to the right employee record is a long chain of small manual steps where one slip puts a report on the wrong record.',
    ],
    architecture: {
      summary:
        'A desktop dashboard collects the vendor, the input and the credentials, then runs a vendor-specific automation script that hands reports to a common upload step.',
      components: [
        { name: 'Dashboard', detail: 'Select vendor, browse the tracker, see the ID count, enter credentials at start and follow a step-by-step log.' },
        { name: 'Excel reader', detail: 'Reads the tracker and extracts the candidate IDs by the chosen ID type.' },
        { name: 'Vendor scripts', detail: 'One automation script per vendor, because each site has a different flow.' },
        { name: 'Upload step', detail: 'Names and uploads each report to the right employee record, then writes the check file.' },
      ],
      stack: [
        { group: 'Language', items: ['Python'] },
        { group: 'Data', items: ['Excel tracker input', 'Excel check output'] },
        { group: 'Automation', items: ['Browser automation per vendor'] },
        { group: 'Interface', items: ['Desktop dashboard'] },
      ],
      decisions: [
        { title: 'Vendor chosen first', detail: 'The inputs the dashboard asks for depend on the vendor, which keeps each flow simple.' },
        { title: 'One script per vendor', detail: 'Vendor sites differ, so isolating each flow means one change cannot break the others.' },
        { title: 'Credentials at run time', detail: 'Logins are requested when a run starts instead of being stored in the code.' },
      ],
    },
    workflow: [
      { stage: 'input', title: 'Select candidates', detail: 'Pick the vendor and the tracker file. The tool extracts the candidate IDs and shows the count.' },
      { stage: 'processing', title: 'Prepare the submission', detail: 'IDs are joined into the format the vendor site accepts and credentials are collected.' },
      { stage: 'logic', title: 'Run the vendor flow', detail: 'The vendor-specific script submits the lot, waits for the reports and downloads the batch.' },
      { stage: 'implementation', title: 'File each report', detail: 'Each candidate PDF is renamed to the required convention and uploaded to the matching employee record.' },
      { stage: 'output', title: 'Verification check', detail: 'An Excel file lists which candidate files were uploaded, and the log records every step.' },
    ],
    impact: {
      solved: 'A long chain of manual submit, download, rename and upload steps across several vendor sites.',
      operational: 'One dashboard and one consistent filing process for every vendor.',
      efficiency: '[ADD: time per batch before and after, once measured]',
      productivity: 'Reports are filed to the right records without hand-copying, which reduces avoidable rework.',
      decisions: 'The Excel check shows at a glance which candidates have reports on file.',
      scalability: 'There is no limit on IDs per submission, and a new vendor is added as a new script.',
      metrics: [],
    },
    links: {
      github: 'https://github.com/your-github-username/criminal-record-automation',
      demo: '',
      docs: '',
    },
  },

  {
    slug: 'pdf-compression-tool',
    title: 'PDF Compression Tool',
    tagline: 'Agreement PDFs brought under the size limit without visible quality loss.',
    summary:
      'A Python tool with a live desktop dashboard that compresses agreement PDFs to fit a 9.5 MB limit, never stops on a bad file, and sorts failures into a separate folder with the reason.',
    tags: ['Python', 'PDF processing', 'Desktop dashboard', 'Batch automation'],
    visual: 'compress',
    image: '',
    highlights: [
      'Targets 9.5 MB without visibly reducing quality',
      'Keeps going when a single file fails',
      'Failed files saved with the reason',
    ],
    overview: {
      purpose: 'Make agreement PDFs small enough to upload while keeping them readable.',
      problem: 'Agreement PDFs exceed the 9.5 MB limit, and shrinking each one by hand risks blurry pages or wasted time.',
      objectives: [
        'Compress each PDF to 9.5 MB or less',
        'Keep quality visually unchanged',
        'Never stop the batch because of one file; move on to the next',
        'Put files that cannot be compressed in a separate folder with the reason',
        'Show progress live: which file is being compressed and which could not be',
      ],
      audience: 'Teams that prepare and upload signed agreements.',
    },
    problemIdentification: [
      'Scanned agreements are large, and an upload limit turns a routine task into trial and error with compression settings.',
      'In a batch of many files, a single corrupt or stubborn PDF should not stop everything or disappear silently. People need to know exactly which ones need attention.',
    ],
    architecture: {
      summary: 'A compression module does the work file by file, and a desktop dashboard chooses folders and reports progress and failures in real time.',
      components: [
        { name: 'compressor.py', detail: 'Reduces each PDF towards the 9.5 MB target while preserving legibility.' },
        { name: 'UI.py dashboard', detail: 'Input folder browser, output location and folder name, live "currently compressing" view and a failed-files list.' },
        { name: 'Failure handling', detail: 'Moves uncompressible files to a separate folder and records the reason.' },
      ],
      stack: [
        { group: 'Language', items: ['Python'] },
        { group: 'Documents', items: ['PDF compression'] },
        { group: 'Interface', items: ['Tkinter desktop dashboard'] },
      ],
      decisions: [
        { title: 'Fail per file, not per batch', detail: 'Each file is handled independently so one error never halts the run.' },
        { title: 'Reasons, not just failures', detail: 'Every failed file is stored with a reason so the next step is obvious.' },
        { title: 'Size target over fixed settings', detail: 'The goal is the 9.5 MB limit with the least visible loss, not a one-size-fits-all compression level.' },
      ],
    },
    workflow: [
      { stage: 'input', title: 'Choose folders', detail: 'Pick the input folder and set where the output folder should be created and what it is called.' },
      { stage: 'processing', title: 'Compress each PDF', detail: 'Files are compressed one by one towards the 9.5 MB target.' },
      { stage: 'logic', title: 'Check the result', detail: 'If a file meets the limit it is kept; if not, or if it errors, it is flagged with a reason.' },
      { stage: 'implementation', title: 'Sort the outcome', detail: 'Compressed files go to the output folder and failures go to a separate folder.' },
      { stage: 'output', title: 'Live summary', detail: 'The dashboard shows the file in progress and lists any file that could not be compressed.' },
    ],
    impact: {
      solved: 'Oversized agreement PDFs blocking uploads, and manual trial-and-error compression.',
      operational: 'A batch is processed in one run, with failures isolated instead of blocking the run.',
      efficiency: '[ADD: time saved per batch, if measured]',
      productivity: 'Staff do not have to experiment with compression settings or hunt for the one file that broke a batch.',
      decisions: 'The failed-files list shows exactly which documents need human attention.',
      scalability: 'The same folder-in, folder-out design works for batches of any size.',
      metrics: [],
    },
    links: {
      github: 'https://github.com/your-github-username/pdf-compression-tool',
      demo: '',
      docs: '',
    },
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)

export const getNeighbours = (slug) => {
  const i = projects.findIndex((p) => p.slug === slug)
  if (i === -1) return { prev: null, next: null }
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  }
}
