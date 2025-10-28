import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Calculator, Maximize2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const AreaCalculator = () => {
  const [area, setArea] = useState<string>("");
  const [result, setResult] = useState<{
    panels: number;
    capacity: number;
    estimatedCost: string;
  } | null>(null);

  const calculatePanels = () => {
    const areaNum = parseFloat(area);
    if (isNaN(areaNum) || areaNum <= 0) {
      return;
    }

    // Average panel size: 1.7 sq meters (340W panel)
    // Considering 70% usable space for proper spacing
    const usableArea = areaNum * 0.7;
    const panelsNeeded = Math.floor(usableArea / 1.7);
    const capacityKW = (panelsNeeded * 340) / 1000;
    
    // Average cost in India: ₹50,000 - ₹60,000 per kW
    const minCost = Math.round(capacityKW * 50000);
    const maxCost = Math.round(capacityKW * 60000);

    setResult({
      panels: panelsNeeded,
      capacity: parseFloat(capacityKW.toFixed(2)),
      estimatedCost: `₹${minCost.toLocaleString('en-IN')} - ₹${maxCost.toLocaleString('en-IN')}`
    });
  };

  return (
    <Card className="border-accent/30 bg-card/50 backdrop-blur-sm shadow-[0_0_30px_rgba(251,191,36,0.2)]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="w-6 h-6 text-accent" />
          Solar Panel Calculator
        </CardTitle>
        <CardDescription>
          Calculate how many solar panels you need based on your rooftop area
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="area" className="flex items-center gap-2">
            <Maximize2 className="w-4 h-4" />
            Available Rooftop Area (in square meters)
          </Label>
          <div className="flex gap-2">
            <Input
              id="area"
              type="number"
              placeholder="e.g., 100"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              min="0"
              step="0.1"
              className="flex-1"
            />
            <Button 
              onClick={calculatePanels}
              className="bg-accent hover:bg-accent/80"
            >
              Calculate
            </Button>
          </div>
        </div>

        {result && (
          <div className="mt-6 p-4 rounded-lg bg-accent/10 border border-accent/30 space-y-3 animate-in fade-in slide-in-from-bottom-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Solar Panels Needed</p>
                <Badge className="text-lg bg-accent/20 text-accent border-accent/50">
                  {result.panels} Panels
                </Badge>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Total Capacity</p>
                <Badge className="text-lg bg-primary/20 text-primary border-primary/50">
                  {result.capacity} kW
                </Badge>
              </div>
            </div>
            
            <div className="pt-3 border-t border-accent/20">
              <p className="text-xs text-muted-foreground mb-1">Estimated Installation Cost</p>
              <p className="text-xl font-bold text-accent">{result.estimatedCost}</p>
              <p className="text-xs text-muted-foreground mt-1">
                *Based on ₹50,000-₹60,000 per kW (including equipment + installation)
              </p>
            </div>

            <div className="text-xs text-muted-foreground pt-2 border-t border-accent/20">
              <p className="font-semibold mb-1">Note:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Each panel approximately 340W, 1.7 sq meters</li>
                <li>70% usable area considered for proper spacing</li>
                <li>Prices may vary based on equipment quality and location</li>
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
