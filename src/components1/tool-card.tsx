import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ToolCard({ tool }: any) {
  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-100">
            <Image
              src={tool.logo_url}
              alt={tool.name}
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          <div>
            <CardTitle className="text-xl">{tool.name}</CardTitle>
            <div className="flex gap-2 mt-2">
              <Badge variant="secondary">{tool.category}</Badge>
              <Badge variant={tool.pricing === "Freemium" ? "default" : "outline"}>
                {tool.pricing}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col justify-between">
        <CardDescription className="line-clamp-3">
          {tool.description}
        </CardDescription>

        <Button asChild className="mt-6 w-full">
          <Link href={tool.website_url} target="_blank" rel="noopener noreferrer">
            Visit Website
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}