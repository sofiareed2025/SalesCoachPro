import { db } from "./db";
import { objections } from "@shared/schema";
import fs from "fs";
import path from "path";

// Normalize objection to database format
function normalizeObjection(obj: any, industry: string): any {
  return {
    id: obj.id,
    industry: industry,
    objection: obj.objection,
    category: obj.category || "General",
    buyerMindset: obj.buyer_mindset || obj.buyerMindset || obj.mindset || null,
    
    classicResponse: obj.classic_response || obj.classicResponse || obj.response || null,
    modernResponse: obj.modern_response || obj.modernResponse || null,
    hybridResponse: obj.hybrid_response || obj.hybridResponse || null,
    
    nlpTechnique: obj.nlp_technique || obj.nlpTechnique || null,
    nlpResponse: obj.nlp_response || obj.nlpResponse || null,
    
    roleplayPrompt: obj.roleplay_prompt || obj.roleplayPrompt || null,
    textRoleplayPrompt: obj.text_roleplay_prompt || obj.textRoleplayPrompt || null,
    voiceRoleplayPrompt: obj.voice_roleplay_prompt || obj.voiceRoleplayPrompt || null,
    
    difficulty: obj.difficulty || null,
    emotionTone: obj.emotion_tone || obj.emotionTone || null,
    salesStage: obj.sales_stage || obj.salesStage || null,
    tags: obj.tags || [],
  };
}

async function importRemainingObjections() {
  console.log("🚀 Importing remaining objections...\n");
  
  const attachedAssetsDir = path.join(process.cwd(), "attached_assets");
  const allObjections: any[] = [];
  
  // 1. Financial Services Part 2 - Pure JSON after first line
  try {
    console.log("📁 Processing Financial Services Part 2...");
    const filePath = path.join(attachedAssetsDir, "Pasted-Finnaical-43-50-id-FS-043-category-Financial-Services-objectio-1762278745840_1762278745841.txt");
    const content = fs.readFileSync(filePath, "utf-8");
    
    // Skip first line and parse as JSON
    const lines = content.split('\n');
    const jsonContent = lines.slice(1).join('\n');
    const parsed = JSON.parse(jsonContent);
    
    const normalized = parsed.map((obj: any) => normalizeObjection(obj, "Financial Services"));
    console.log(`   ✅ Extracted ${normalized.length} objections\n`);
    allObjections.push(...normalized);
  } catch (error) {
    console.error("   ❌ Error:", error);
  }
  
  // 2. Real Estate - Extract manually from the JS file
  try {
    console.log("📁 Processing Real Estate...");
    const filePath = path.join(attachedAssetsDir, "Pasted--use-client-import-useState-from-react-import-Card-from-components-ui-card-impor-1762278181901_1762278181902.txt");
    const content = fs.readFileSync(filePath, "utf-8");
    
    // Use eval in a safe way to extract the JavaScript array
    const match = content.match(/const objectionData\s*=\s*(\[[\s\S]*?\n\]);/);
    if (match) {
      const objectionData = eval(match[1]);
      const normalized = objectionData.map((obj: any) => normalizeObjection(obj, "Real Estate"));
      console.log(`   ✅ Extracted ${normalized.length} objections\n`);
      allObjections.push(...normalized);
    }
  } catch (error) {
    console.error("   ❌ Error:", error);
  }
  
  // 3. Solar - Extract manually from the JS file
  try {
    console.log("📁 Processing Solar...");
    const filePath = path.join(attachedAssetsDir, "Pasted--use-client-import-useState-from-react-import-Card-from-components-ui-card-impor-1762278223556_1762278223557.txt");
    const content = fs.readFileSync(filePath, "utf-8");
    
    // Use eval in a safe way to extract the JavaScript array
    const match = content.match(/const objectionData\s*=\s*(\[[\s\S]*?\n\]);/);
    if (match) {
      const objectionData = eval(match[1]);
      const normalized = objectionData.map((obj: any) => normalizeObjection(obj, "Solar"));
      console.log(`   ✅ Extracted ${normalized.length} objections\n`);
      allObjections.push(...normalized);
    }
  } catch (error) {
    console.error("   ❌ Error:", error);
  }
  
  console.log(`\n📊 Total new objections to import: ${allObjections.length}`);
  
  if (allObjections.length === 0) {
    console.log("ℹ️  No new objections to import.");
    return;
  }
  
  // Insert new objections
  console.log("📥 Importing...");
  await db.insert(objections).values(allObjections).onConflictDoNothing();
  
  console.log("\n✅ Successfully imported remaining objections!");
}

// Run
importRemainingObjections()
  .then(() => {
    console.log("\n🎉 Import complete!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("\n❌ Import failed:", error);
    console.error(error.stack);
    process.exit(1);
  });
