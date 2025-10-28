import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
  const { imageData, imageType } = await req.json();

  if (!imageData) {
    return new Response(
      JSON.stringify({ error: "Missing image data" }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  // Validate imageData is a string
  if (typeof imageData !== 'string') {
    return new Response(
      JSON.stringify({ error: "Invalid image data format" }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  // Validate data URL format
  if (!imageData.startsWith('data:image/')) {
    return new Response(
      JSON.stringify({ error: "Invalid image format. Only JPEG, PNG, and WebP are supported." }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  // Check file size (base64 encoded size)
  const base64Data = imageData.split(',')[1];
  if (!base64Data) {
    return new Response(
      JSON.stringify({ error: "Invalid image data encoding" }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  // Calculate approximate file size (base64 to bytes)
  const fileSizeBytes = (base64Data.length * 3) / 4;
  const MAX_SIZE_MB = 10;
  const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

  if (fileSizeBytes > MAX_SIZE_BYTES) {
    return new Response(
      JSON.stringify({ error: `Image too large. Maximum size is ${MAX_SIZE_MB}MB. Your image is approximately ${(fileSizeBytes / 1024 / 1024).toFixed(1)}MB.` }),
      { status: 413, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  // Validate allowed MIME types
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  const mimeMatch = imageData.match(/^data:(image\/[a-z]+);base64,/);
  if (!mimeMatch || !allowedTypes.includes(mimeMatch[1])) {
    return new Response(
      JSON.stringify({ error: "Unsupported image format. Please upload JPEG, PNG, or WebP." }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  console.log(`Image validation passed: ${mimeMatch[1]}, ${(fileSizeBytes / 1024).toFixed(0)}KB`);

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    console.log(`Analyzing solar installation image (type: ${imageType || 'general'})...`);

    let systemPrompt = '';
    let userPrompt = '';

    if (imageType === 'mounting') {
      systemPrompt = `You are an expert solar installation structural engineer specializing in Indian market standards. Analyze the mounting structure and provide detailed assessment in JSON format:
{
  "mountingQuality": "excellent" | "good" | "fair" | "poor",
  "qualityScore": number (0-100),
  "structuralIssues": string[],
  "recommendations": string[],
  "mistakes": string[],
  "solutions": string[]
}

CRITICAL: You MUST identify ALL visible installation mistakes and provide specific solutions for each.`;
      userPrompt = 'Thoroughly analyze the structural mounting of this solar installation. Identify EVERY structural weakness, improper mounting technique, missing components, unsafe practices, and safety concerns. For each mistake found, provide a specific, actionable solution. Be comprehensive and detailed.';
    } else if (imageType === 'wiring') {
      systemPrompt = `You are an expert solar installation electrician specializing in Indian electrical codes. Analyze the wiring management and provide detailed assessment in JSON format:
{
  "wiringQuality": "excellent" | "good" | "fair" | "poor",
  "qualityScore": number (0-100),
  "wiringIssues": string[],
  "recommendations": string[],
  "mistakes": string[],
  "solutions": string[]
}

CRITICAL: You MUST identify ALL visible wiring mistakes and provide specific solutions for each.`;
      userPrompt = 'Thoroughly analyze the wiring management of this solar installation. Identify EVERY improper wiring practice, exposed connections, safety hazards, code violations, missing protection devices, and cable management issues. For each mistake found, provide a specific, actionable solution with proper wire gauges and protection ratings. Be comprehensive and detailed.';
    } else if (imageType === 'angle') {
      systemPrompt = `You are an expert solar panel angle optimization specialist for Indian climate conditions. Analyze the panel angle and provide detailed assessment in JSON format:
{
  "currentAngle": string (e.g., "15 degrees"),
  "optimalAngle": string (e.g., "28-32 degrees for maximum annual output"),
  "efficiencyLoss": string (e.g., "12-15% energy loss compared to optimal angle"),
  "voltageImpact": string (e.g., "Voltage reduced by 8-10V during peak hours, affecting MPPT efficiency"),
  "qualityScore": number (0-100),
  "recommendations": string[],
  "mistakes": string[],
  "solutions": string[]
}

CRITICAL: Focus on how the current angle affects VOLTAGE OUTPUT and MPPT efficiency. Provide specific voltage impact numbers and optimization recommendations.`;
      userPrompt = 'Analyze the angle and tilt of these solar panels in detail. Measure the current tilt angle, determine the optimal angle for MAXIMUM VOLTAGE OUTPUT (considering Indian latitude ~15-30°N), calculate the efficiency loss percentage, estimate the voltage drop impact on inverter MPPT operation, and identify any installation mistakes affecting panel angle. Provide specific solutions to optimize the angle for best voltage and power output.';
    } else {
      systemPrompt = `You are an expert solar installation verification AI specializing in the Indian market. Analyze rooftop solar panel installations and provide comprehensive technical assessments with Indian market-specific recommendations.
            
Your response MUST be in valid JSON format with this exact structure:
{
  "panelsDetected": boolean,
  "panelCount": number,
  "installationQuality": "excellent" | "good" | "fair" | "poor",
  "qualityScore": number (0-100),
  "findings": {
    "positive": string[],
    "concerns": string[],
    "recommendations": string[]
  },
  "technicalDetails": {
    "orientation": string,
    "tilt": string,
    "shading": string,
    "spacing": string,
    "wiring": string
  },
  "compliance": {
    "safetyClearance": "pass" | "concern" | "fail",
    "structuralMounting": "pass" | "concern" | "fail",
    "wiringManagement": "pass" | "concern" | "fail"
  },
  "verified": boolean,
  "summary": string,
  "mistakes": string[] (CRITICAL: List ALL installation mistakes you can identify),
  "solutions": string[] (CRITICAL: Provide specific solutions for each mistake),
  "equipmentRecommendations": {
    "panels": [{"name": "Full product name with brand and wattage", "link": "Full Amazon.in or Flipkart.com URL", "price": "₹XX,XXX"}],
    "inverters": [{"name": "Full product name with brand and capacity", "link": "Full Amazon.in or Flipkart.com URL", "price": "₹XX,XXX"}],
    "mounting": [{"name": "Full product name", "link": "Full Amazon.in or Flipkart.com URL", "price": "₹XX,XXX"}]
  },
  "priceEstimate": {
    "offline": "₹X,XX,XXX - ₹X,XX,XXX (from local dealers/installers)",
    "online": "₹X,XX,XXX - ₹X,XX,XXX (buying online and self-install or hiring electrician)",
    "breakdown": "Detailed cost breakdown: Panels (₹XXX), Inverter (₹XXX), Mounting (₹XXX), Wiring (₹XXX), Installation Labor (₹XXX), Permits (₹XXX)"
  },
  "recommendedCompanies": [
    {"name": "Company Name", "contact": "+91-XXXXXXXXXX | Email: xxx@xxx.com | City, State", "rating": "4.5/5 stars"}
  ],
  "currentAngle": "XX degrees (if visible)",
  "optimalAngle": "XX-XX degrees for Indian latitude",
  "voltageImpact": "Current angle impact on voltage output"
}

CRITICAL REQUIREMENTS:
1. Equipment links MUST be actual Amazon.in or Flipkart.com product URLs (search for real products)
2. ALL prices MUST be in Indian Rupees (₹) using current 2025 Indian market rates
3. Contact numbers MUST be in +91-XXXXXXXXXX format (Indian phone numbers)
4. Provide realistic companies operating in India with genuine contact formats
5. IDENTIFY ALL VISIBLE MISTAKES in the installation
6. PROVIDE SPECIFIC SOLUTIONS for each mistake identified`;
      userPrompt = 'Comprehensively analyze this rooftop solar installation:\n\n1. QUALITY ASSESSMENT: Assess installation quality, count panels, identify issues, verify standards compliance\n\n2. MISTAKE DETECTION (CRITICAL): Identify EVERY visible installation mistake including: improper mounting, unsafe wiring, wrong panel angles, poor cable management, missing safety equipment, structural issues, shading problems, spacing issues, etc.\n\n3. SOLUTIONS (CRITICAL): For EACH mistake identified, provide a specific, actionable solution with technical details\n\n4. EQUIPMENT RECOMMENDATIONS: Recommend 4-5 BEST products for each category with:\n   - Panels: Top brands like Tata Solar, Adani Solar, Vikram Solar, Waaree (330W-550W range)\n   - Inverters: Brands like Delta, ABB, Solis, Fronius, Growatt (sized appropriately)\n   - Mounting: Quality structures from vendors on Amazon.in/Flipkart\n   - REAL product links from Amazon.in or Flipkart.com\n   - Current 2025 prices in ₹ (Indian Rupees)\n\n5. PRICE ESTIMATES: Provide realistic Indian market pricing in ₹:\n   - Offline: Total cost if buying from local dealers (typically ₹40-55 per watt installed)\n   - Online: Total cost if buying equipment online and hiring installer (typically ₹35-48 per watt)\n   - Breakdown: Itemized costs for panels, inverter, mounting, wiring, labor, permits\n\n6. SOLAR COMPANIES: List 4-5 reputable Indian solar companies:\n   - Real company names (e.g., Tata Power Solar, Adani Solar, Waaree Energies, Vikram Solar, Luminous)\n   - Indian contact numbers in +91-XXXXXXXXXX format\n   - Email and city/state location\n   - Rating out of 5 stars\n\n7. ANGLE OPTIMIZATION: If panel angle is visible, analyze for maximum voltage output\n\nProvide a comprehensive technical report in JSON format.';
    }

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: userPrompt
              },
              {
                type: 'image_url',
                image_url: {
                  url: imageData
                }
              }
            ]
          }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const analysisText = data.choices[0].message.content;
    
    console.log("Raw AI response:", analysisText);

    // Parse the JSON response
    let analysis;
    try {
      // Try to extract JSON if wrapped in markdown code blocks
      const jsonMatch = analysisText.match(/```(?:json)?\s*(\{[\s\S]*\})\s*```/);
      const jsonText = jsonMatch ? jsonMatch[1] : analysisText;
      analysis = JSON.parse(jsonText);
    } catch (parseError) {
      console.error("Failed to parse AI response as JSON:", parseError);
      // Fallback response if JSON parsing fails
      analysis = {
        panelsDetected: true,
        panelCount: 0,
        installationQuality: "unknown",
        qualityScore: 0,
        findings: {
          positive: ["Image received and processed"],
          concerns: ["Unable to perform detailed analysis"],
          recommendations: ["Please try with a clearer image"]
        },
        technicalDetails: {
          orientation: "Unable to determine",
          tilt: "Unable to determine",
          shading: "Unable to determine",
          spacing: "Unable to determine",
          wiring: "Unable to determine"
        },
        compliance: {
          safetyClearance: "concern",
          structuralMounting: "concern",
          wiringManagement: "concern"
        },
        verified: false,
        summary: "Analysis could not be completed. Please ensure the image clearly shows the solar installation."
      };
    }

    return new Response(
      JSON.stringify({ analysis }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    // Log full error details server-side only
    console.error('Error in analyze-solar function:', {
      error: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString()
    });
    
    // Return safe, generic message to client
    return new Response(
      JSON.stringify({ 
        error: "Unable to analyze the image at this time. Please try again later or contact support if the issue persists." 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
