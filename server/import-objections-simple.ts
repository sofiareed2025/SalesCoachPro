import { db } from "./db";
import { objections } from "@shared/schema";

// This script manually imports all objections from the parsed data
// Each array was extracted from the attached_assets files

// Auto Sales (57 objections) - from Pasted--import-useState-from-react-import-Card-from-components-ui-card-import-Button--1762277224451
import autoSalesData from "../attached_assets/Pasted--import-useState-from-react-import-Card-from-components-ui-card-import-Button--1762277224451_1762277224456.txt?raw";

// Direct Marketing MLM (100 objections) - from Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762277590536
import directMarketingData from "../attached_assets/Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762277590536_1762277590540.txt?raw";

// Financial Services Part 1 (42 objections) - from Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762277727065
import financialPart1Data from "../attached_assets/Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762277727065_1762277727067.txt?raw";

// Financial Services Part 2 (58 objections) - from Pasted-Finnaical-43-50
import financialPart2Data from "../attached_assets/Pasted-Finnaical-43-50-id-FS-043-category-Financial-Services-objectio-1762278745840_1762278745841.txt?raw";

// Insurance (100 objections) - from Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762277809016
import insuranceData from "../attached_assets/Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762277809016_1762277809017.txt?raw";

// Medical/Pharmaceutical (100 objections) - from Pasted--use-client-import-useState-from-react-import-Card-from-components-ui-card-impor-1762277878607
import medicalData from "../attached_assets/Pasted--use-client-import-useState-from-react-import-Card-from-components-ui-card-impor-1762277878607_1762277878609.txt?raw";

// Mortgage (100 objections) - from Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762278049676
import mortgageData from "../attached_assets/Pasted--use-client-import-useState-from-react-import-Button-from-components-ui-button-i-1762278049676_1762278049677.txt?raw";

// Real Estate (8 objections) - from Pasted--use-client-import-useState-from-react-import-Card-from-components-ui-card-impor-1762278181901
import realEstateData from "../attached_assets/Pasted--use-client-import-useState-from-react-import-Card-from-components-ui-card-impor-1762278181901_1762278181902.txt?raw";

// Solar (25 objections) - from Pasted--use-client-import-useState-from-react-import-Card-from-components-ui-card-impor-1762278223556
import solarData from "../attached_assets/Pasted--use-client-import-useState-from-react-import-Card-from-components-ui-card-impor-1762278223556_1762278223557.txt?raw";

function extractObjectionData(content: string): any[] {
  // Find the objectionData array in the file
  const match = content.match(/const objectionData\s*=\s*(\[[\s\S]*?\n\])/);
  if (!match) {
    return [];
  }
  
  // Convert JavaScript object literals to JSON by adding quotes to keys
  let jsArray = match[1];
  
  // Replace unquoted keys with quoted keys
  jsArray = jsArray.replace(/(\w+):/g, '"$1":');
  
  // Fix strings that use single quotes
  jsArray = jsArray.replace(/:\s*'([^']*)'/g, ': "$1"');
  
  // Fix arrays in tags
  jsArray = jsArray.replace(/(\w+):/g, '"$1":');
  
  try {
    return JSON.parse(jsArray);
  } catch (e) {
    console.error("Error parsing:", e);
    return [];
  }
}

async function importAllObjections() {
  console.log("🚀 Starting objection import...\n");
  
  const allData = [
    { data: autoSalesData, industry: "Auto Sales" },
    { data: directMarketingData, industry: "Direct Marketing MLM" },
    { data: financialPart1Data, industry: "Financial Services" },
    { data: financialPart2Data, industry: "Financial Services" },
    { data: insuranceData, industry: "Insurance" },
    { data: medicalData, industry: "Medical/Pharmaceutical" },
    { data: mortgageData, industry: "Mortgage" },
    { data: realEstateData, industry: "Real Estate" },
    { data: solarData, industry: "Solar" },
  ];
  
  const allObjections: any[] = [];
  
  for (const { data, industry } of allData) {
    const objections = extractObjectionData(data);
    console.log(`✓ ${industry}: ${objections.length} objections`);
    allObjections.push(...objections);
  }
  
  console.log(`\n📊 Total objections: ${allObjections.length}`);
  
  // Clear existing objections
  console.log("\n🗑️  Clearing existing objections...");
  await db.delete(objections);
  
  // Insert all objections
  console.log("📥 Importing objections...");
  await db.insert(objections).values(allObjections);
  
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
    process.exit(1);
  });
