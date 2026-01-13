const { extractJsonFromText } = require("../utils/formatJson");
const openrouter = require("./openai.service");

async function processRfpWithAI(rawText) {
  const prompt = `
    You are an AI assistant helping with procurement.

    From the following RFP text, extract structured information and evaluate quality.

    Return ONLY valid JSON in this format:

    {
    "structuredData": {
        "items": [
        {
            "name": "",
            "quantity": null,
            "specifications": {}
        }
        ],
        "budget": null,
        "deliveryTimelineDays": null,
        "paymentTerms": "",
        "warranty": ""
    },
    "aiSummary": "",
    "aiQualityScore": 0,
    "completenessScore": 0,
    "riskFlags": []
    }

    RFP Text:
    """${rawText}"""
    `;

  const response = await openrouter.chat.completions.create({
    model: "mistralai/mistral-7b-instruct:free",
    messages: [{ role: "user", content: prompt }],
    temperature: 0,
  });

  console.log("response here", response.choices[0].message);
  return extractJsonFromText(response.choices[0].message.content);
}

module.exports = { processRfpWithAI };
