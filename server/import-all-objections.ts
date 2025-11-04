import { db } from "./db";
import { objections } from "@shared/schema";
import fs from "fs";
import path from "path";

// Helper function to safely extract data from different formats
function normalizeObjection(obj: any, industry: string): any {
  return {
    id: obj.id,
    industry: industry,
    objection: obj.objection,
    category: obj.category || "General",
    buyerMindset: obj.buyer_mindset || obj.buyerMindset || obj.mindset || null,
    
    // Response types
    classicResponse: obj.classic_response || obj.classicResponse || null,
    modernResponse: obj.modern_response || obj.modernResponse || null,
    hybridResponse: obj.hybrid_response || obj.hybridResponse || null,
    
    // NLP data
    nlpTechnique: obj.nlp_technique || obj.nlpTechnique || null,
    nlpResponse: obj.nlp_response || obj.nlpResponse || null,
    
    // Roleplay prompts
    roleplayPrompt: obj.roleplay_prompt || obj.roleplayPrompt || null,
    textRoleplayPrompt: obj.text_roleplay_prompt || obj.textRoleplayPrompt || null,
    voiceRoleplayPrompt: obj.voice_roleplay_prompt || obj.voiceRoleplayPrompt || null,
    
    // Metadata
    difficulty: obj.difficulty || null,
    emotionTone: obj.emotion_tone || obj.emotionTone || null,
    salesStage: obj.sales_stage || obj.salesStage || null,
    tags: obj.tags || [],
  };
}

// Function to extract objectionData array from file content
function extractObjectionData(content: string): any[] {
  // Try to find the objectionData array
  const match = content.match(/const objectionData\s*=\s*(\[[\s\S]*?\]);/);
  if (match) {
    try {
      // Use eval to parse the JavaScript array (safe since we control the input)
      const data = eval(match[1]);
      return data;
    } catch (e) {
      console.error("Error parsing objectionData:", e);
      return [];
    }
  }
  
  // Try to parse as JSON array directly
  try {
    const trimmed = content.trim();
    if (trimmed.startsWith('[')) {
      return JSON.parse(trimmed);
    }
  } catch (e) {
    // Not JSON
  }
  
  return [];
}

async function importAllObjections() {
  const allObjections: any[] = [];
  
  // Define file mappings: [filename, industry]
  const fileMap = [
    // Auto Sales (57 objections)
    { pattern: "Pasted--import-useState-from-react-import-Card-from-components-ui-card-import-Button--1762277224451", industry: "Auto Sales" },
    
    // Direct Marketing MLM (100 objections)
    { pattern: "Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762277590536", industry: "Direct Marketing MLM" },
    
    // Financial Services Part 1 (42 objections)
    { pattern: "Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762277727065", industry: "Financial Services" },
    
    // Financial Services Part 2 (58 objections) 
    { pattern: "Pasted-Finnaical-43-50-id-FS-043-category-Financial-Services-objectio-1762278745840", industry: "Financial Services" },
    
    // Insurance (100 objections)
    { pattern: "Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762277809016", industry: "Insurance" },
    
    // Medical/Pharmaceutical (100 objections)
    { pattern: "Pasted--use-client-import-useState-from-react-import-Card-from-components-ui-card-impor-1762277878607", industry: "Medical/Pharmaceutical" },
    
    // Mortgage (100 objections)
    { pattern: "Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762278049676", industry: "Mortgage" },
    
    // Real Estate (8 objections)
    { pattern: "Pasted--use-client-import-useState-from-react-import-Card-from-components-ui-card-impor-1762278181901", industry: "Real Estate" },
    
    // Solar (25 objections)
    { pattern: "Pasted--use-client-import-useState-from-react-import-Card-from-components-ui-card-impor-1762278223556", industry: "Solar" },
  ];
  
  for (const { pattern, industry } of fileMap) {
    try {
      // Find files matching pattern
      const attachedAssetsDir = path.join(process.cwd(), "attached_assets");
      const files = fs.readdirSync(attachedAssetsDir);
      const matchingFile = files.find(f => f.startsWith(pattern));
      
      if (!matchingFile) {
        console.log(`⚠️  File not found for ${industry}: ${pattern}`);
        continue;
      }
      
      const filePath = path.join(attachedAssetsDir, matchingFile);
      const content = fs.readFileSync(filePath, "utf-8");
      
      let data: any[] = [];
      
      // For Mortgage file, it's pure JSON
      if (industry === "Mortgage") {
        try {
          data = JSON.parse(content);
        } catch (e) {
          console.error(`Error parsing Mortgage JSON:`, e);
          continue;
        }
      } else {
        // For other files, extract from JavaScript
        data = extractObjectionData(content);
      }
      
      console.log(`✓ Found ${data.length} objections for ${industry}`);
      
      // Normalize and add to collection
      const normalized = data.map(obj => normalizeObjection(obj, industry));
      allObjections.push(...normalized);
      
    } catch (error) {
      console.error(`Error processing ${industry}:`, error);
    }
  }
  
  console.log(`\n📊 Total objections to import: ${allObjections.length}`);
  
  // Clear existing objections first
  console.log("\n🗑️  Clearing existing objections...");
  await db.delete(objections);
  
  // Insert all objections
  console.log("📥 Importing objections...");
  
  // Insert in batches of 100 to avoid any potential issues
  const batchSize = 100;
  for (let i = 0; i < allObjections.length; i += batchSize) {
    const batch = allObjections.slice(i, i + batchSize);
    await db.insert(objections).values(batch);
    console.log(`   Imported ${Math.min(i + batchSize, allObjections.length)}/${allObjections.length}`);
  }
  
  console.log("\n✅ Successfully imported all objections!");
  
  // Show breakdown by industry
  const breakdown = allObjections.reduce((acc: any, obj) => {
    acc[obj.industry] = (acc[obj.industry] || 0) + 1;
    return acc;
  }, {});
  
  console.log("\n📈 Import breakdown by industry:");
  Object.entries(breakdown).forEach(([industry, count]) => {
    console.log(`   ${industry}: ${count} objections`);
  });
}

// Run the import
if (import.meta.url === `file://${process.argv[1]}`) {
  importAllObjections()
    .then(() => {
      console.log("\n🎉 Import complete!");
      process.exit(0);
    })
    .catch((error) => {
      console.error("\n❌ Import failed:", error);
      process.exit(1);
    });
}

export { importAllObjections };
