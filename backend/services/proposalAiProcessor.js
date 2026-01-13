const openrouter = require("./openrouter.service");
const { extractJsonFromText } = require("../utils/formatJson");

async function processProposalWithAI(rawText) {
  const prompt = `
    You are an AI assistant helping with procurement.

    Extract proposal details from the vendor response below.
    Return ONLY valid JSON (no markdown).

    JSON format:
    {
    "parsedData": {
        "totalPrice": null,
        "deliveryTimelineDays": null,
        "warranty": "",
        "paymentTerms": "",
        "itemBreakdown": [
        {
            "itemName": "",
            "unitPrice": null,
            "quantity": null
        }
        ],
        "notes": ""
    },
    "aiConfidenceScore": 0
    }

    Vendor Response:
    """${rawText}"""
    `;

  const response = await openrouter.chat.completions.create({
    model: "mistralai/mistral-7b-instruct:free",
    messages: [{ role: "user", content: prompt }],
    temperature: 0,
  });

  const content = response.choices[0].message.content;
  return extractJsonFromText(content);
}

module.exports = { processProposalWithAI };
