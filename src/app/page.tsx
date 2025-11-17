"use client";

import tools from "@/data/tools.json";
import { ToolCard } from "@/components1/tool-card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [pricing, setPricing] = useState("all");

  const filtered = tools.filter((tool: any) => {
    const matchesSearch = tool.name.toLowerCase().includes(search.toLowerCase()) ||
                         tool.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "all" || tool.category === category;
    const matchesPricing = pricing === "all" || tool.pricing === pricing;
    return matchesSearch && matchesCategory && matchesPricing;
  });

  const categories = [...new Set(tools.map((t: any) => t.category))];
  const pricings = [...new Set(tools.map((t: any) => t.pricing))];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12 mt-8">
        <h1 className="text-5xl font-bold mb-4">Discover the Best AI Tools of 2025</h1>
        <p className="text-xl text-muted-foreground">Curated directory with search, filters & dark mode</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <Input placeholder="Search tools..." value={search} onChange={(e) => setSearch(e.target.value)} className="md:w-96" />
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="w-48"><SelectValue placeholder="Category" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat: string) => (<SelectItem key={cat} value={cat}>{cat}</SelectItem>))}
          </SelectContent>
        </Select>
        <Select value={pricing} onValueChange={setPricing}>
          <SelectTrigger className="w-48"><SelectValue placeholder="Pricing" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Pricing</SelectItem>
            {pricings.map((p: string) => (<SelectItem key={p} value={p}>{p}</SelectItem>))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((tool: any) => (<ToolCard key={tool.id} tool={tool} />))}
      </div>
    </div>
  );
}