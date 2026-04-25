import React, { useState, useMemo } from "react";
import { useDataset } from "@/contexts/DatasetContext";
import { 
  Search, Filter, Shield, AlertTriangle, ChevronLeft, ChevronRight, 
  ExternalLink, BarChart, Info, MoreHorizontal
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

const ITEMS_PER_PAGE = 20;

const DatasetExplorer = () => {
  const { dataset } = useDataset();
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = useMemo(() => {
    return dataset.filter(record => {
      const matchesSearch = 
        record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.company_profile.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesFilter = 
        filter === "all" || 
        (filter === "fraud" && record.fraudulent === 1) ||
        (filter === "legit" && record.fraudulent === 0);
      
      return matchesSearch && matchesFilter;
    });
  }, [dataset, searchTerm, filter]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  if (dataset.length === 0) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search by title or company..." 
            className="pl-10 bg-background/50"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        
        <div className="flex gap-4 items-center w-full md:w-auto">
          <Select 
            value={filter} 
            onValueChange={(val) => {
              setFilter(val);
              setCurrentPage(1);
            }}
          >
            <SelectTrigger className="w-[180px] bg-background/50">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4" />
                <SelectValue placeholder="Filter by status" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Records</SelectItem>
              <SelectItem value="fraud">Fraudulent Only</SelectItem>
              <SelectItem value="legit">Legitimate Only</SelectItem>
            </SelectContent>
          </Select>
          
          <div className="text-sm text-muted-foreground whitespace-nowrap">
            Showing <span className="font-bold text-foreground">{filteredData.length}</span> results
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border/40 overflow-hidden bg-background/40 backdrop-blur-sm">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent bg-muted/30">
              <TableHead className="font-bold">Job Title</TableHead>
              <TableHead className="font-bold">Company / Context</TableHead>
              <TableHead className="hidden md:table-cell font-bold">Experience</TableHead>
              <TableHead className="font-bold text-center">Ground Truth</TableHead>
              <TableHead className="font-bold text-right">Risk Check</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.length > 0 ? (
              paginatedData.map((row, idx) => (
                <TableRow key={idx} className="group hover:bg-primary/5 transition-colors">
                  <TableCell className="font-medium max-w-[200px] truncate">
                    {row.title}
                  </TableCell>
                  <TableCell className="text-muted-foreground max-w-[250px] truncate text-xs">
                    {row.company_profile || "No profile available"}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-xs italic">
                    {row.required_experience}
                  </TableCell>
                  <TableCell className="text-center">
                    {row.fraudulent === 1 ? (
                      <Badge variant="destructive" className="bg-destructive/10 text-destructive border-destructive/20">
                        Fraud
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                        Legit
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                       <span className={`text-xs font-bold ${row.fraudulent === 1 ? 'text-destructive' : 'text-success'}`}>
                         {row.fraudulent === 1 ? 'High' : 'Low'} Risk
                       </span>
                       <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                         <Info className="w-4 h-4" />
                       </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                  No records matching your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-2">
          <div className="text-sm text-muted-foreground">
            Page <span className="font-bold text-foreground">{currentPage}</span> of {totalPages}
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="h-9 w-9 p-0"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="h-9 w-9 p-0"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DatasetExplorer;
