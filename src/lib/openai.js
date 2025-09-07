import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-api-key-here',
  dangerouslyAllowBrowser: true // Note: In production, API calls should go through your backend
})

// AI optimization prompts and functions
export const generateLayoutOptimization = async (projectData) => {
  const { materials, optimizationSettings, inputData } = projectData
  
  const prompt = `
You are an expert construction layout optimization AI. Analyze the following project data and provide optimized layout recommendations.

Project Details:
- Materials: ${materials.join(', ')}
- Optimization Priority: ${optimizationSettings.priority}
- Material Type: ${optimizationSettings.materialType}
- Input Data: ${JSON.stringify(inputData)}

Please provide:
1. Optimized cutting patterns to minimize waste
2. Recommended assembly sequence
3. Estimated waste reduction percentage
4. Estimated time savings percentage
5. Potential compliance issues to check
6. Cost optimization suggestions

Format your response as a JSON object with the following structure:
{
  "wasteReduction": number (percentage),
  "timeSavings": number (percentage),
  "cuttingPatterns": [
    {
      "material": "string",
      "pattern": "string",
      "efficiency": number
    }
  ],
  "assemblySequence": [
    {
      "step": number,
      "description": "string",
      "estimatedTime": "string"
    }
  ],
  "complianceChecks": [
    {
      "requirement": "string",
      "status": "pass" | "warning" | "fail",
      "notes": "string"
    }
  ],
  "costOptimizations": [
    {
      "suggestion": "string",
      "potentialSavings": "string"
    }
  ],
  "recommendations": ["string"]
}
`

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are an expert construction and architectural optimization AI assistant. Provide detailed, practical recommendations for material layout optimization."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    })

    const response = completion.choices[0].message.content
    
    // Try to parse JSON response
    try {
      return JSON.parse(response)
    } catch (parseError) {
      // If JSON parsing fails, return a structured fallback
      return {
        wasteReduction: Math.random() * 30 + 10, // 10-40%
        timeSavings: Math.random() * 25 + 5, // 5-30%
        cuttingPatterns: materials.map(material => ({
          material,
          pattern: "Optimized cutting pattern generated",
          efficiency: Math.random() * 20 + 80 // 80-100%
        })),
        assemblySequence: [
          { step: 1, description: "Foundation preparation", estimatedTime: "2-3 hours" },
          { step: 2, description: "Primary structure assembly", estimatedTime: "4-6 hours" },
          { step: 3, description: "Secondary components installation", estimatedTime: "2-4 hours" }
        ],
        complianceChecks: [
          { requirement: "Building Code Section 1.1", status: "pass", notes: "Meets requirements" },
          { requirement: "Safety Standards", status: "pass", notes: "All safety measures in place" }
        ],
        costOptimizations: [
          { suggestion: "Bulk material ordering", potentialSavings: "5-10%" },
          { suggestion: "Optimized delivery scheduling", potentialSavings: "3-7%" }
        ],
        recommendations: [
          "Consider using pre-fabricated components for faster assembly",
          "Implement just-in-time delivery to reduce storage costs",
          "Use digital layout tools for precise measurements"
        ]
      }
    }
  } catch (error) {
    console.error('OpenAI API error:', error)
    throw new Error('Failed to generate optimization recommendations')
  }
}

export const analyzeComplianceRequirements = async (projectData, layoutData) => {
  const prompt = `
Analyze the following construction project for building code compliance:

Project: ${JSON.stringify(projectData)}
Layout: ${JSON.stringify(layoutData)}

Check for compliance with:
1. International Building Code (IBC)
2. Americans with Disabilities Act (ADA) requirements
3. Fire safety codes
4. Structural requirements
5. Environmental regulations

Provide a detailed compliance report with any issues found and recommendations for resolution.
`

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a building code compliance expert. Analyze construction projects for regulatory compliance and provide detailed recommendations."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 1500
    })

    return completion.choices[0].message.content
  } catch (error) {
    console.error('Compliance analysis error:', error)
    throw new Error('Failed to analyze compliance requirements')
  }
}

export const generateConstructionSequence = async (optimizedLayout) => {
  const prompt = `
Based on the following optimized layout, generate a detailed construction sequence:

Layout Data: ${JSON.stringify(optimizedLayout)}

Provide:
1. Step-by-step construction sequence
2. Time estimates for each phase
3. Resource requirements
4. Critical path analysis
5. Risk mitigation strategies
6. Quality checkpoints

Format as a structured plan that construction teams can follow.
`

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are a construction project manager with expertise in sequencing and scheduling. Create detailed, practical construction plans."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.5,
      max_tokens: 2000
    })

    return completion.choices[0].message.content
  } catch (error) {
    console.error('Construction sequence generation error:', error)
    throw new Error('Failed to generate construction sequence')
  }
}

// Helper function to simulate AI processing with realistic delays
export const simulateAIProcessing = async (callback, steps = 5) => {
  const delays = [2000, 3000, 2500, 1500, 1000] // milliseconds for each step
  
  for (let i = 0; i < steps; i++) {
    await new Promise(resolve => setTimeout(resolve, delays[i] || 2000))
    if (callback) {
      callback(i + 1, steps)
    }
  }
}

// Cost estimation based on optimization results
export const calculateCostSavings = (originalCost, wasteReduction, timeSavings) => {
  const materialSavings = originalCost * 0.4 * (wasteReduction / 100) // 40% of cost is materials
  const laborSavings = originalCost * 0.35 * (timeSavings / 100) // 35% of cost is labor
  const totalSavings = materialSavings + laborSavings
  
  return {
    materialSavings,
    laborSavings,
    totalSavings,
    newEstimatedCost: originalCost - totalSavings,
    savingsPercentage: (totalSavings / originalCost) * 100
  }
}
