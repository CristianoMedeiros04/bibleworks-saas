import { useUIStore } from "@/stores/uiStore";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const showDevelopmentToast = (feature: string) => {
  toast.info(`${feature} - Em desenvolvimento`, {
    description: "Esta funcionalidade será implementada em breve.",
    duration: 2000,
  });
};

export function StatusBar() {
  const { currentVersion } = useUIStore();

  return (
    <div className="flex items-center justify-between px-2 py-0.5 bg-background border-t border-border text-[10px] text-muted-foreground">
      {/* Left section */}
      <div className="flex items-center gap-1">
        <span className="font-semibold text-foreground">Treasure</span>
        <span className="text-muted-foreground/50">|</span>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-4 px-1 text-[10px] font-medium text-primary hover:bg-accent"
          onClick={() => showDevelopmentToast("Versão Bíblica")}
        >
          {currentVersion}
        </Button>
        <span className="text-muted-foreground/50">|</span>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-4 px-1 text-[10px] hover:bg-accent"
          onClick={() => showDevelopmentToast("Limits")}
        >
          Limits
        </Button>
        <span className="text-muted-foreground/50">|</span>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-4 px-1 text-[10px] hover:bg-accent"
          onClick={() => showDevelopmentToast("Strong's")}
        >
          Strong's
        </Button>
        <span className="text-muted-foreground/50">|</span>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-4 px-1 text-[10px] hover:bg-accent"
          onClick={() => showDevelopmentToast("Browse")}
        >
          Browse
        </Button>
        <span className="text-muted-foreground/50">|</span>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-4 px-1 text-[10px] hover:bg-accent"
          onClick={() => showDevelopmentToast("Analysis")}
        >
          Analysis
        </Button>
        <span className="text-muted-foreground/50">|</span>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-4 px-1 text-[10px] hover:bg-accent"
          onClick={() => showDevelopmentToast("Tr Notes")}
        >
          Tr Notes
        </Button>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-1">
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-4 px-1 text-[10px] hover:bg-accent"
          onClick={() => showDevelopmentToast("Qere")}
        >
          Qere
        </Button>
        <span className="text-muted-foreground/50">|</span>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-4 px-1 text-[10px] hover:bg-accent"
          onClick={() => showDevelopmentToast("Kethib")}
        >
          Kethib
        </Button>
        <span className="text-muted-foreground/50">|</span>
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-4 px-1 text-[10px] hover:bg-accent"
          onClick={() => showDevelopmentToast("English (US)")}
        >
          English (US)
        </Button>
      </div>
    </div>
  );
}
