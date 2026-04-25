import React, { useRef } from "react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import { useDataset } from "@/contexts/DatasetContext";
import { Button } from "@/components/ui/button";
import { 
  Upload, Database, BarChart3, List, Trash2, 
  Download, Loader2, ShieldCheck, AlertCircle 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DataAnalyticsDashboard from "@/components/DataAnalyticsDashboard";
import DatasetExplorer from "@/components/DatasetExplorer";
import { toast } from "sonner";

const DataIntelligence = () => {
  const { dataset, isLoading, loadCSV, loadSample, clearDataset } = useDataset();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== "text/csv" && !file.name.endsWith(".csv")) {
        toast.error("Please upload a valid CSV file");
        return;
      }
      loadCSV(file);
      toast.success("Dataset loading started...");
    }
  };

  const onUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen bg-background selection:bg-primary/30">
      <Navbar />
      
      <main className="pt-28 pb-20 container max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight">
              Data <span className="text-gradient">Intelligence</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Analyze recruitment fraud patterns from real-world datasets.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {dataset.length > 0 && (
              <Button 
                variant="outline" 
                onClick={clearDataset}
                className="rounded-xl border-destructive/20 text-destructive hover:bg-destructive/5"
              >
                <Trash2 className="mr-2 w-4 h-4" /> Clear Data
              </Button>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              accept=".csv" 
              className="hidden" 
            />
            <Button 
              variant="outline" 
              onClick={onUploadClick}
              disabled={isLoading}
              className="rounded-xl border-primary/20 hover:bg-primary/5"
            >
              <Upload className="mr-2 w-4 h-4" /> Upload CSV
            </Button>
            <Button 
              onClick={loadSample}
              disabled={isLoading}
              className="rounded-xl gradient-primary shadow-glow group"
            >
              {isLoading ? (
                <Loader2 className="mr-2 w-4 h-4 animate-spin" />
              ) : (
                <Database className="mr-2 w-4 h-4 group-hover:scale-110 transition-transform" />
              )}
              {dataset.length > 0 ? "Reload Sample Data" : "Use Built-in Sample"}
            </Button>
          </div>
        </div>

        {dataset.length === 0 && !isLoading ? (
          <div className="py-20 text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="mx-auto w-24 h-24 rounded-3xl bg-secondary/30 flex items-center justify-center">
              <Database className="w-12 h-12 text-muted-foreground" />
            </div>
            <div className="space-y-3 max-w-lg mx-auto">
              <h2 className="text-2xl font-bold">No Dataset Loaded</h2>
              <p className="text-muted-foreground leading-relaxed">
                Upload a job vacancy dataset (like the EMSCAD CSV from Kaggle) or click 
                "Use Built-in Sample" to explore fraud trends and train our risk engine.
              </p>
            </div>
            <div className="flex justify-center gap-4">
               <Card className="p-4 bg-background/50 border-dashed border-2 cursor-pointer hover:border-primary/50 transition-colors" onClick={onUploadClick}>
                 <div className="flex flex-col items-center gap-2">
                   <Download className="w-6 h-6 text-primary" />
                   <span className="text-xs font-bold uppercase">Drop CSV Here</span>
                 </div>
               </Card>
            </div>
          </div>
        ) : isLoading ? (
          <div className="py-32 text-center space-y-4">
            <Loader2 className="w-12 h-12 animate-spin mx-auto text-primary" />
            <p className="text-lg font-medium animate-pulse">Processing dataset records...</p>
          </div>
        ) : (
          <div className="space-y-12 animate-in fade-in duration-1000">
            {/* Quick Status Bar */}
            <div className="p-1 rounded-2xl bg-secondary/30 border border-border/40 flex flex-wrap items-center gap-4 px-6 py-3">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <ShieldCheck className="w-4 h-4 text-success" />
                <span className="text-success">{dataset.length.toLocaleString()} Records Active</span>
              </div>
              <div className="h-4 w-px bg-border/60 hidden md:block" />
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <AlertCircle className="w-4 h-4" />
                <span>Compatible with EMSCAD standard columns</span>
              </div>
            </div>

            <Tabs defaultValue="analytics" className="w-full">
              <TabsList className="grid w-full grid-cols-2 max-w-md p-1 bg-secondary/50 rounded-2xl h-14 mb-8">
                <TabsTrigger value="analytics" className="rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-sm text-sm font-bold">
                  <BarChart3 className="mr-2 w-4 h-4" /> Live Analytics
                </TabsTrigger>
                <TabsTrigger value="explorer" className="rounded-xl data-[state=active]:bg-background data-[state=active]:shadow-sm text-sm font-bold">
                  <List className="mr-2 w-4 h-4" /> Dataset Explorer
                </TabsTrigger>
              </TabsList>

              <TabsContent value="analytics" className="focus-visible:outline-none">
                <DataAnalyticsDashboard />
              </TabsContent>
              
              <TabsContent value="explorer" className="focus-visible:outline-none">
                <DatasetExplorer />
              </TabsContent>
            </Tabs>
          </div>
        )}
      </main>

      <FooterSection />
    </div>
  );
};

export default DataIntelligence;
