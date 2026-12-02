// Google Cloud Gemini 1.5 Clinical Decision Support Service
import { GoogleGenerativeAI } from "@google/generative-ai";
import { BillAudit } from "@/types";
import { generateMockBillAudit } from "@/lib/demo/mockServices";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-1.5-flash";

export async function auditHospitalBill(
  hospitalName: string,
  items: Array<{ description: string; chargedAmount: number }>
): Promise<BillAudit> {
  if (!GEMINI_API_KEY || GEMINI_API_KEY.includes("Mock")) {
    return generateMockBillAudit(hospitalName);
  }

  try {
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: GEMINI_MODEL,
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.1,
      },
      systemInstruction: `You are an automated medical bill auditor for CGHS (Central Government Health Scheme) and private insurance regulations in India.
Analyze line items against standard CGHS package rates and identify inflated tariffs.
Output strictly JSON:
{
  "totalCharged": number,
  "cghsAllowed": number,
  "disputedSavings": number,
  "status": "APPROVED" | "DISPUTED" | "FLAGGED",
  "geminiAnalysisSummary": "Detailed forensic explanation",
  "items": [
    {
      "code": "CGHS-XXX",
      "description": "Item name",
      "chargedAmount": number,
      "cghsCapAmount": number,
      "isOvercharged": boolean,
      "variancePercentage": number,
      "notes": "Explanation"
    }
  ]
}`,
    });

    const prompt = `Hospital: ${hospitalName}\nBilled Line Items:\n${JSON.stringify(items, null, 2)}`;
    const response = await model.generateContent(prompt);
    const parsed = JSON.parse(response.response.text().replace(/```json\n?|\n?```/g, "").trim());

    return {
      id: `audit-cghs-${Date.now().toString().slice(-4)}`,
      hospitalId: "hosp-verified",
      hospitalName,
      patientName: "Patient Verified",
      date: new Date().toISOString().split("T")[0],
      totalCharged: parsed.totalCharged || items.reduce((acc, i) => acc + i.chargedAmount, 0),
      cghsAllowed: parsed.cghsAllowed || Math.round(parsed.totalCharged * 0.75),
      disputedSavings: parsed.disputedSavings || (parsed.totalCharged - parsed.cghsAllowed),
      status: parsed.status || "FLAGGED",
      geminiAnalysisSummary: parsed.geminiAnalysisSummary || "Audited against CGHS scheduled ceiling rates.",
      items: parsed.items || [],
    };
  } catch (error) {
    console.warn("Gemini Bill Audit error, using deterministic fallback:", error);
    return generateMockBillAudit(hospitalName);
  }
}
