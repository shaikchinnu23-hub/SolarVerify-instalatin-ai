import { CheckCircle2, XCircle, AlertCircle, TrendingUp, Shield, Zap, ShieldAlert, Share2, ShoppingCart, DollarSign, Phone, Wrench } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface AnalysisData {
  panelsDetected?: boolean;
  panelCount?: number;
  installationQuality?: string;
  qualityScore: number;
  findings?: {
    positive: string[];
    concerns: string[];
    recommendations: string[];
  };
  technicalDetails?: {
    orientation: string;
    tilt: string;
    shading: string;
    spacing: string;
    wiring: string;
  };
  compliance?: {
    safetyClearance: string;
    structuralMounting: string;
    wiringManagement: string;
  };
  verified?: boolean;
  summary?: string;
  equipmentRecommendations?: {
    panels: Array<{name: string; link: string; price: string}>;
    inverters: Array<{name: string; link: string; price: string}>;
    mounting: Array<{name: string; link: string; price: string}>;
  };
  priceEstimate?: {
    offline: string;
    online: string;
    breakdown: string;
  };
  recommendedCompanies?: Array<{name: string; contact: string; rating: string}>;
  mistakes?: string[];
  solutions?: string[];
  recommendations?: string[];
  currentAngle?: string;
  optimalAngle?: string;
  voltageImpact?: string;
  efficiencyLoss?: string;
}

interface AnalysisResultsProps {
  analysis: AnalysisData;
  imageUrl: string;
  imageType?: string;
}

export const AnalysisResults = ({ analysis, imageUrl, imageType = "general" }: AnalysisResultsProps) => {
  const handleShare = async () => {
    const shareText = `Solar Installation Analysis Results\n\nQuality Score: ${analysis.qualityScore}/100\nSummary: ${analysis.summary || 'Analysis complete'}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Solar Installation Analysis',
          text: shareText,
        });
        toast.success("Shared successfully!");
      } catch (error) {
        toast.error("Failed to share");
      }
    } else {
      navigator.clipboard.writeText(shareText);
      toast.success("Copied to clipboard!");
    }
  };

  // Render specialized analysis for specific image types
  if (imageType === "mounting" || imageType === "wiring" || imageType === "angle") {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <Card className="overflow-hidden border-primary/30 shadow-[0_0_30px_rgba(0,255,255,0.2)]">
          <CardContent className="p-0 relative">
            <img src={imageUrl} alt="Analysis" className="w-full h-auto" />
            <Button
              onClick={handleShare}
              size="sm"
              className="absolute top-4 right-4 bg-primary/80 hover:bg-primary"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </CardContent>
        </Card>

        <Card className="border-primary/30 bg-card/50 backdrop-blur-sm shadow-[0_0_30px_rgba(0,255,255,0.2)]">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Wrench className="w-6 h-6 text-primary" />
                {imageType === "mounting" && "Structural Mounting Analysis"}
                {imageType === "wiring" && "Wiring Management Analysis"}
                {imageType === "angle" && "Panel Angle Analysis"}
              </CardTitle>
              <Badge className={`${
                analysis.qualityScore >= 80 ? "bg-green-500/20 text-green-400" :
                analysis.qualityScore >= 60 ? "bg-yellow-500/20 text-yellow-400" :
                "bg-red-500/20 text-red-400"
              }`}>
                Score: {analysis.qualityScore}/100
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Progress value={analysis.qualityScore} className="h-3" />

            {imageType === "angle" && analysis.currentAngle && (
              <div className="p-4 border border-primary/30 bg-primary/5 rounded-lg space-y-2">
                <p className="text-sm"><strong>Current Angle:</strong> {analysis.currentAngle}</p>
                <p className="text-sm"><strong>Optimal Angle:</strong> {analysis.optimalAngle}</p>
                <p className="text-sm"><strong>Voltage Impact:</strong> {analysis.voltageImpact}</p>
                <p className="text-sm"><strong>Efficiency Loss:</strong> {analysis.efficiencyLoss}</p>
              </div>
            )}

            {analysis.mistakes && analysis.mistakes.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2 text-red-400">
                  <AlertCircle className="w-5 h-5" />
                  Issues Found
                </h4>
                <ul className="space-y-2">
                  {analysis.mistakes.map((mistake: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <XCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                      <span>{mistake}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {analysis.solutions && analysis.solutions.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2 text-green-400">
                  <CheckCircle2 className="w-5 h-5" />
                  Solutions
                </h4>
                <ul className="space-y-2">
                  {analysis.solutions.map((solution: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>{solution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {analysis.recommendations && (
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2 text-accent">
                  <TrendingUp className="w-5 h-5" />
                  Recommendations
                </h4>
                <ul className="space-y-2">
                  {analysis.recommendations.map((rec: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <Zap className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  const getQualityColor = (quality: string) => {
    switch (quality.toLowerCase()) {
      case 'excellent': return 'text-success';
      case 'good': return 'text-success';
      case 'fair': return 'text-warning';
      case 'poor': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getComplianceIcon = (status: string) => {
    switch (status) {
      case 'pass': return <CheckCircle2 className="w-5 h-5 text-success" />;
      case 'fail': return <XCircle className="w-5 h-5 text-destructive" />;
      default: return <AlertCircle className="w-5 h-5 text-warning" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Status */}
      <Card className="border-2 shadow-card overflow-hidden">
        <div className={`h-2 ${analysis.verified ? 'bg-gradient-to-r from-success to-success/70' : 'bg-gradient-to-r from-warning to-warning/70'}`} />
        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-4">
            {analysis.verified ? (
              <div className="rounded-full bg-success/10 p-4">
                <CheckCircle2 className="w-12 h-12 text-success" />
              </div>
            ) : (
              <div className="rounded-full bg-warning/10 p-4">
                <AlertCircle className="w-12 h-12 text-warning" />
              </div>
            )}
          </div>
          <CardTitle className="text-3xl">
            {analysis.verified ? 'Installation Verified' : 'Review Required'}
          </CardTitle>
          <CardDescription className="text-base pt-2">
            {analysis.summary}
          </CardDescription>
          <Button
            onClick={handleShare}
            size="sm"
            variant="outline"
            className="mt-4 mx-auto"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share Results
          </Button>
        </CardHeader>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Image Preview */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Analyzed Image
            </CardTitle>
          </CardHeader>
          <CardContent>
            <img 
              src={imageUrl} 
              alt="Solar installation" 
              className="rounded-lg w-full object-cover shadow-lg"
            />
            {analysis.panelCount !== undefined && (
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Panels Detected:</span>
                <Badge variant="secondary" className="text-base">
                  {analysis.panelCount} {analysis.panelCount === 1 ? 'Panel' : 'Panels'}
                </Badge>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quality Score */}
        <div className="space-y-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Quality Assessment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Overall Quality</span>
                  {analysis.installationQuality && (
                    <span className={`text-xl font-bold capitalize ${getQualityColor(analysis.installationQuality)}`}>
                      {analysis.installationQuality}
                    </span>
                  )}
                </div>
                <Progress value={analysis.qualityScore} className="h-3" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>0%</span>
                  <span className="font-medium text-foreground">{analysis.qualityScore}%</span>
                  <span>100%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {analysis.compliance && (
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  Compliance Checks
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {Object.entries(analysis.compliance).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <span className="text-sm font-medium capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <div className="flex items-center gap-2">
                      {getComplianceIcon(value)}
                      <Badge variant={value === 'pass' ? 'default' : value === 'fail' ? 'destructive' : 'secondary'}>
                        {value}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Technical Details */}
      {analysis.technicalDetails && (
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Technical Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(analysis.technicalDetails).map(([key, value]) => (
                <div key={key} className="p-4 rounded-lg bg-muted/50 space-y-1">
                  <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    {key}
                  </div>
                  <div className="text-sm font-semibold text-foreground">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Equipment Recommendations */}
      {analysis.equipmentRecommendations && (
        <Card className="border-primary/30 bg-card/50 backdrop-blur-sm shadow-[0_0_30px_rgba(0,255,255,0.2)]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="w-6 h-6 text-primary" />
              Recommended Equipment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {analysis.equipmentRecommendations.panels && (
              <div>
                <h4 className="font-semibold mb-3 text-primary flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  Solar Panels
                </h4>
                <div className="space-y-3">
                  {analysis.equipmentRecommendations.panels.map((item, idx) => (
                    <div key={idx} className="flex flex-col gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20 hover:border-primary/40 transition-all">
                      <div className="font-medium">{item.name}</div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Price: <span className="font-semibold text-accent">{item.price}</span></span>
                        {item.link && (
                          <Button size="sm" className="bg-primary hover:bg-primary/80" asChild>
                            <a href={item.link} target="_blank" rel="noopener noreferrer">
                              View Product →
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {analysis.equipmentRecommendations.inverters && (
              <div>
                <h4 className="font-semibold mb-3 text-secondary flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  Inverters
                </h4>
                <div className="space-y-3">
                  {analysis.equipmentRecommendations.inverters.map((item, idx) => (
                    <div key={idx} className="flex flex-col gap-2 p-3 rounded-lg bg-secondary/10 border border-secondary/20 hover:border-secondary/40 transition-all">
                      <div className="font-medium">{item.name}</div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Price: <span className="font-semibold text-accent">{item.price}</span></span>
                        {item.link && (
                          <Button size="sm" className="bg-secondary hover:bg-secondary/80" asChild>
                            <a href={item.link} target="_blank" rel="noopener noreferrer">
                              View Product →
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {analysis.equipmentRecommendations.mounting && (
              <div>
                <h4 className="font-semibold mb-3 text-accent flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  Mounting Systems
                </h4>
                <div className="space-y-3">
                  {analysis.equipmentRecommendations.mounting.map((item, idx) => (
                    <div key={idx} className="flex flex-col gap-2 p-3 rounded-lg bg-accent/10 border border-accent/20 hover:border-accent/40 transition-all">
                      <div className="font-medium">{item.name}</div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Price: <span className="font-semibold text-accent">{item.price}</span></span>
                        {item.link && (
                          <Button size="sm" className="bg-accent hover:bg-accent/80" asChild>
                            <a href={item.link} target="_blank" rel="noopener noreferrer">
                              View Product →
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Price Estimates */}
      {analysis.priceEstimate && (
        <Card className="border-accent/30 bg-accent/5 shadow-[0_0_20px_rgba(251,191,36,0.2)]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-accent">
              <DollarSign className="w-6 h-6" />
              Price Estimates
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">Offline Purchase</p>
                <p className="text-2xl font-bold text-primary">{analysis.priceEstimate.offline}</p>
              </div>
              <div className="p-4 bg-secondary/5 rounded-lg border border-secondary/20">
                <p className="text-sm text-muted-foreground mb-1">Online Purchase</p>
                <p className="text-2xl font-bold text-secondary">{analysis.priceEstimate.online}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">{analysis.priceEstimate.breakdown}</p>
          </CardContent>
        </Card>
      )}

      {/* Recommended Companies */}
      {analysis.recommendedCompanies && analysis.recommendedCompanies.length > 0 && (
        <Card className="border-primary/30 bg-card/50 backdrop-blur-sm shadow-[0_0_30px_rgba(0,255,255,0.2)]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="w-6 h-6 text-primary" />
              Recommended Solar Companies
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analysis.recommendedCompanies.map((company, idx) => (
                <div key={idx} className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-lg">{company.name}</h4>
                    <Badge className="bg-accent/20 text-accent">{company.rating}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {company.contact}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Findings */}
      {analysis.findings && (
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="shadow-card border-success/30">
            <CardHeader>
              <CardTitle className="text-success flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                Positive Findings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {analysis.findings.positive.map((item, idx) => (
                  <li key={idx} className="text-sm flex items-start gap-2">
                    <span className="text-success mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-card border-warning/30">
            <CardHeader>
              <CardTitle className="text-warning flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Concerns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {analysis.findings.concerns.map((item, idx) => (
                  <li key={idx} className="text-sm flex items-start gap-2">
                    <span className="text-warning mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-card border-primary/30">
            <CardHeader>
              <CardTitle className="text-primary flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {analysis.findings.recommendations.map((item, idx) => (
                  <li key={idx} className="text-sm flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Safety Precautions */}
      <Card className="shadow-card border-destructive/50 bg-destructive/5 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <ShieldAlert className="w-6 h-6" />
            Safety Precautions & Guidelines
          </CardTitle>
          <CardDescription>
            Always follow these safety guidelines when working with solar installations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
              <span className="text-destructive text-xl flex-shrink-0">⚠️</span>
              <div>
                <strong className="text-foreground">System Shutdown:</strong>
                <span className="text-muted-foreground"> Always turn off the solar system and verify zero voltage before performing any maintenance or repairs</span>
              </div>
            </li>
            <li className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
              <span className="text-destructive text-xl flex-shrink-0">⚠️</span>
              <div>
                <strong className="text-foreground">Safety Equipment:</strong>
                <span className="text-muted-foreground"> Wear appropriate PPE including insulated gloves, safety glasses, and non-conductive footwear</span>
              </div>
            </li>
            <li className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
              <span className="text-destructive text-xl flex-shrink-0">⚠️</span>
              <div>
                <strong className="text-foreground">Weather Conditions:</strong>
                <span className="text-muted-foreground"> Never work on panels during wet conditions, storms, or high winds</span>
              </div>
            </li>
            <li className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
              <span className="text-destructive text-xl flex-shrink-0">⚠️</span>
              <div>
                <strong className="text-foreground">Fall Protection:</strong>
                <span className="text-muted-foreground"> Ensure proper fall protection systems when accessing rooftop installations above 2 meters</span>
              </div>
            </li>
            <li className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
              <span className="text-destructive text-xl flex-shrink-0">⚠️</span>
              <div>
                <strong className="text-foreground">Professional Consultation:</strong>
                <span className="text-muted-foreground"> Consult certified solar professionals for major repairs, electrical work, or safety concerns</span>
              </div>
            </li>
            <li className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
              <span className="text-destructive text-xl flex-shrink-0">⚠️</span>
              <div>
                <strong className="text-foreground">Regular Inspections:</strong>
                <span className="text-muted-foreground"> Conduct professional inspections at least twice per year and after severe weather events</span>
              </div>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};