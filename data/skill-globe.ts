
export const skillGlobe: [string, string, string][] = [
  // Generative AI
  ["RAG", `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2 2 0 0 1 1.7.7L20 8v12a2 2 0 0 1-2 2z"/><circle cx="11.5" cy="14.5" r="2.5"/><path d="m13.3 16.3 1.7 1.7"/></svg>`, "accent"],

  ["Multimodal RAG", `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/></svg>`, "accent"],

  ["LangChain", `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.8 0a6.9 6.9 0 0 0-4.9 2L5.45 5.45l3.27 3.27 3.43-3.43a2.3 2.3 0 0 1 3.28 3.28L12 12l3.27 3.27 3.43-3.43c2.7-2.7 2.7-7.13 0-9.82A6.9 6.9 0 0 0 13.8 0M8.73 8.73 5.3 12.16a6.95 6.95 0 0 0 9.82 9.82l3.43-3.43-3.27-3.27-3.43 3.43a2.3 2.3 0 0 1-3.28-3.28L12 12z"/></svg>`, "accent"],

  ["LangGraph", `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M7.5 12H12l4.5-7M12 12l4.5 7"/></svg>`, "accent"],

  ["Groq", `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2a7 7 0 1 0 7 7v5a7 7 0 1 1-7-12z"/><path d="M12 14h7"/></svg>`, "#F55036"],

  // Vector Databases
  ["Pinecone", `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 12 2.8M21 5v3m0 4-3 5h4l-3 5M3 12a9 3 0 0 0 11.6 2.9"/></svg>`, "#00B48D"],

  ["FAISS", `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5m9 4h-5M12 21v-5m-9-4h5"/></svg>`, "#3578C7"],

  ["ChromaDB", `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8m0-12.8L5.6 18.4"/></svg>`, "#6C5CE7"],

  // Programming
  ["Python", `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.86 0C6.7 0 6.26 2.2 6.26 3.2v2.2h5.73v.73H4.1c-1.66 0-3.1 1-3.57 2.9-.53 2.18-.55 3.54 0 5.82.4 1.69 1.38 2.9 3.04 2.9h1.97v-2.62c0-1.89 1.63-3.55 3.57-3.55h5.72c1.59 0 2.86-1.31 2.86-2.91V3.2c0-1.55-1.31-2.72-2.86-2.98A18 18 0 0 0 11.86 0M8.76 1.75a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2M18.42 6.12v2.54c0 1.97-1.67 3.63-3.58 3.63H9.12c-1.57 0-2.86 1.34-2.86 2.91v5.45c0 1.55 1.35 2.46 2.86 2.91 1.81.53 3.55.63 5.72 0 1.44-.42 2.86-1.26 2.86-2.91V18.5h-5.72v-.73h8.58c1.66 0 2.28-1.16 2.86-2.9.6-1.8.57-3.52 0-5.82-.41-1.66-1.2-2.9-2.86-2.9z"/></svg>`, "#3776AB"],

  ["SQL", `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/></svg>`, "#E38C32"],

  // Data Analytics
  ["EDA", `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3v18h18M8 17v-3m5 3V5m5 12V9"/></svg>`, "accent"],

  ["Power BI", `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 13h5v8H3zm7-6h5v14h-5zm7-5h5v19h-5z"/></svg>`, "#F2C811"],

  ["Pandas", `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 3v18M12 7v10M17 3v18"/><circle cx="7" cy="8" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="17" cy="16" r="1"/></svg>`, "#150458"],

  ["Matplotlib", `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 20V4m0 16h18"/><path d="m5 16 5-6 4 3 6-8"/></svg>`, "#11557C"],

  // Backend
  ["FastAPI", `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0m-.83 5.45h7.55l-7.58 5.33h5.18L5.28 18.54z"/></svg>`, "#009688"],

  // Frontend
  ["HTML", `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1.5 0h21l-1.91 21.56L12 24l-8.56-2.44zM8.5 9.75l-.23-2.72 10.06.01.23-2.62-13.64-.01.7 8.01h9.13l-.33 3.43-2.91.8-2.95-.81-.19-2.11H6.25l.33 4.17L12 19.35l5.38-1.44.74-8.16z"/></svg>`, "#E34F26"],

  ["CSS", `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1.5 0h21l-1.91 21.56L12 24l-8.56-2.44zM12 4.4l-6.6-.01.32 2.63 6.28.01v2.72H6.02l.7 7.61 5.28 1.47 5.3-1.47.72-7.61H12V7.03h6.28l.23-2.63z"/></svg>`, "#663399"],

  ["JavaScript", `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 2h20v20H2z"/><path d="M13 17.5c.4.7 1 1.1 1.8 1.1.7 0 1.1-.3 1.1-.8 0-.6-.5-.8-1.3-1.2l-.5-.2c-1.5-.6-2.5-1.4-2.5-3.1 0-1.5 1.1-2.7 2.9-2.7 1.3 0 2.3.5 3 1.8l-1.6 1c-.4-.7-.8-1-1.4-1-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.5.2c1.8.8 2.8 1.6 2.8 3.3 0 1.9-1.5 2.9-3.4 2.9-1.9 0-3.1-.9-3.7-2.2zm-7 .2c.3.5.5.9 1.1.9.5 0 .8-.2.8-1.1v-6.8h2.1v6.9c0 2.2-1.3 3.2-3 3.2-1.6 0-2.6-.8-3.1-1.9z" fill="#fff"/></svg>`, "#F7DF1E"],

  // Version Control
  ["Git", `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.56 11.06 12.94.44a1.5 1.5 0 0 0-2.12 0L8.6 2.66l2.8 2.8a1.7 1.7 0 0 1 2.15 2.16l2.7 2.7a1.7 1.7 0 1 1-1.02 1.02l-2.52-2.52v6.63a1.7 1.7 0 1 1-1.4 0V8.72a1.7 1.7 0 0 1-.92-2.24l-2.75-2.75L.44 11.06a1.5 1.5 0 0 0 0 2.12l10.62 10.62a1.5 1.5 0 0 0 2.12 0l10.38-10.62a1.5 1.5 0 0 0 0-2.12"/></svg>`, "#F05032"],

  ["GitHub", `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.38c.6.1.8-.26.8-.57v-2.2c-3.34.73-4.04-1.42-4.04-1.42-.55-1.4-1.33-1.77-1.33-1.77-1.09-.75.08-.74.08-.74 1.2.09 1.84 1.23 1.84 1.23 1.07 1.83 2.8 1.3 3.48.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.94 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.63-5.48 5.93.43.37.81 1.1.81 2.22v3.3c0 .31.2.68.81.57A12 12 0 0 0 12 .5"/></svg>`, "#181717"],
];
