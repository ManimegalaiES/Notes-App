import { featureFlags } from './feature_flags';

// ... existing code ...

function processNote(note: Note) {
  if (featureFlags.gemini2_flash_enabled) {
    // Use Gemini 2.0 Flash for processing
    console.log("Using Gemini 2.0 Flash to process the note.");
    // ... Gemini 2.0 Flash processing logic ...
  } else {
    // Use the default processing logic
    console.log("Using default processing to process the note.");
    // ... Default processing logic ...
  }
}

// ... existing code ...
