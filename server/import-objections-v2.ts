import { db } from "./db";
import { objections } from "@shared/schema";
import fs from "fs";
import path from "path";

// Helper to convert JavaScript object notation to JSON
function jsToJson(jsString: string): string {
  return jsString
    // Add quotes around unquoted keys
    .replace(/([{,]\s*)([a-zA-Z_][a-zA-Z0-9_]*)(\s*:)/g, '$1"$2"$3')
    // Convert single quotes to double quotes (but be careful with apostrophes in strings)
    .replace(/:\s*'([^']*)'/g, ': "$1"')
    .replace(/,\s*'([^']*)'/g, ', "$1"');
}

function extractAndParseObjections(content: string, industry: string): any[] {
  try {
    // Extract the objectionData array - more flexible pattern
    const arrayMatch = content.match(/const objectionData\s*=\s*(\[[^\]]*\{[\s\S]*?\}\s*\])/);
    
    if (!arrayMatch) {
      // Try to find a JSON array directly
      const jsonMatch = content.match(/(\[\s*\{[\s\S]*?\}\s*\])/);
      if (jsonMatch) {
        try {
          const parsed = JSON.parse(jsonMatch[1]);
          return parsed.map((obj: any) => normalizeObjection(obj, industry));
        } catch (e) {
          console.error(`  Error parsing JSON for ${industry}:`, e);
          return [];
        }
      }
      console.log(`  No objectionData found for ${industry}`);
      return [];
    }
    
    // Convert JavaScript to JSON
    let jsonString = jsToJson(arrayMatch[1]);
    
    // Try to parse as JSON
    try {
      const parsed = JSON.parse(jsonString);
      return parsed.map((obj: any) => normalizeObjection(obj, industry));
    } catch (e) {
      console.error(`  JSON parse error for ${industry}:`, e);
      return [];
    }
  } catch (error) {
    console.error(`  Error extracting objections for ${industry}:`, error);
    return [];
  }
}

function normalizeObjection(obj: any, industry: string): any {
  return {
    id: obj.id,
    industry: industry,
    objection: obj.objection,
    category: obj.category || "General",
    buyerMindset: obj.buyer_mindset || obj.buyerMindset || obj.mindset || null,
    
    // Response types
    classicResponse: obj.classic_response || obj.classicResponse || obj.response || null,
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

async function importAllObjections() {
  console.log("🚀 Starting objection import...\n");
  
  const attachedAssetsDir = path.join(process.cwd(), "attached_assets");
  
  const files = [
    { filename: "Pasted--import-useState-from-react-import-Card-from-components-ui-card-import-Button--1762277224451_1762277224456.txt", industry: "Auto Sales" },
    { filename: "Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762277590536_1762277590540.txt", industry: "Direct Marketing MLM" },
    { filename: "Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762277727065_1762277727067.txt", industry: "Financial Services" },
    { filename: "Pasted-Finnaical-43-50-id-FS-043-category-Financial-Services-objectio-1762278745840_1762278745841.txt", industry: "Financial Services" },
    { filename: "Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762277809016_1762277809017.txt", industry: "Insurance" },
    { filename: "Pasted--use-client-import-useState-from-react-import-Card-from-components-ui-card-impor-1762277878607_1762277878609.txt", industry: "Medical/Pharmaceutical" },
    { filename: "Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762278049676_1762278049677.txt", industry: "Mortgage" },
    { filename: "Pasted--use-client-import-useState-from-react-import-Card-from-components-ui-card-impor-1762278181901_1762278181902.txt", industry: "Real Estate" },
    { filename: "Pasted--use-client-import-useState-from-react-import-Card-from-components-ui-card-impor-1762278223556_1762278223557.txt", industry: "Solar" },
  ];
  
  const allObjections: any[] = [];
  
  for (const { filename, industry } of files) {
    try {
      const filePath = path.join(attachedAssetsDir, filename);
      const content = fs.readFileSync(filePath, "utf-8");
      
      const objections = extractAndParseObjections(content, industry);
      console.log(`✓ ${industry}: ${objections.length} objections`);
      allObjections.push(...objections);
    } catch (error) {
      console.error(`❌ Error processing ${industry}:`, error);
    }
  }
  
  console.log(`\n📊 Total objections to import: ${allObjections.length}`);
  
  if (allObjections.length === 0) {
    console.error("❌ No objections found! Check file paths and parsing.");
    return;
  }
  
  // Clear existing objections
  console.log("\n🗑️  Clearing existing objections...");
  await db.delete(objections);
  
  // Insert all objections in batches
  console.log("📥 Importing objections...");
  const batchSize = 100;
  for (let i = 0; i < allObjections.length; i += batchSize) {
    const batch = allObjections.slice(i, i + batchSize);
    await db.insert(objections).values(batch);
    console.log(`   Imported ${Math.min(i + batchSize, allObjections.length)}/${allObjections.length}`);
  }
  
  // Show breakdown
  const breakdown = allObjections.reduce((acc: any, obj) => {
    acc[obj.industry] = (acc[obj.industry] || 0) + 1;
    return acc;
  }, {});
  
  console.log("\n📈 Import breakdown by industry:");
  Object.entries(breakdown).sort().forEach(([industry, count]) => {
    console.log(`   ${industry}: ${count} objections`);
  });
  
  console.log("\n✅ Successfully imported all objections!");
}

// Run
importAllObjections()
  .then(() => {
    console.log("\n🎉 Import complete!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("\n❌ Import failed:", error);
    console.error(error.stack);
    process.exit(1);
  });
