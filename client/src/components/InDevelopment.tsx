import { Construction } from "lucide-react";

interface InDevelopmentProps {
  title?: string;
  description?: string;
}

export function InDevelopment({ 
  title = "Informações sobre a versão bíblica",
  description = "Em desenvolvimento" 
}: InDevelopmentProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full py-12 text-muted-foreground">
      <Construction className="h-12 w-12 mb-4 opacity-20" />
      <p className="text-sm font-medium">{title}</p>
      <p className="text-xs mt-1">{description}</p>
    </div>
  );
}
