
'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { CalendarIcon, Download, FileText } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function ReportsPage() {
    const [date, setDate] = useState<Date | undefined>(new Date());
    const { toast } = useToast();

    const handleGenerateReport = () => {
        toast({
            title: "Report Generated!",
            description: "Your report has been generated and is ready for download.",
        });
    };
    
    const handleDownload = () => {
        toast({
            title: "Downloading Report...",
            description: "Your report will be downloaded shortly.",
        });
    };

  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">Generate and download your financial reports.</p>
      </div>

      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
            <CardTitle>Generate Report</CardTitle>
            <CardDescription>Select the report type and date range to generate a downloadable report.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="space-y-2">
                <label className="text-sm font-medium">Report Type</label>
                <Select>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a report type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="expense">Expense Report</SelectItem>
                        <SelectItem value="income">Income Statement</SelectItem>
                        <SelectItem value="investment">Investment Portfolio</SelectItem>
                        <SelectItem value="tax">Tax Summary</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="space-y-2">
                <label className="text-sm font-medium">Date Range</label>
                 <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        variant={"outline"}
                        className={cn(
                        "w-full justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                    />
                    </PopoverContent>
                </Popover>
            </div>
            <Button size="lg" className="w-full" onClick={handleGenerateReport}>
                <FileText className="mr-2 h-5 w-5" />
                Generate Report
            </Button>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>Generated Reports</CardTitle>
            <CardDescription>Your previously generated reports are available for download.</CardDescription>
        </CardHeader>
        <CardContent>
            <ul className="space-y-2">
                <li className="flex justify-between items-center p-3 bg-muted rounded-lg">
                    <div>
                        <p className="font-semibold">Expense Report - August 2024</p>
                        <p className="text-sm text-muted-foreground">Generated on: 01 Sep 2024</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={handleDownload}>
                        <Download className="h-5 w-5" />
                    </Button>
                </li>
                 <li className="flex justify-between items-center p-3 bg-muted rounded-lg">
                    <div>
                        <p className="font-semibold">Tax Summary - FY 2023-24</p>
                        <p className="text-sm text-muted-foreground">Generated on: 15 Jul 2024</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={handleDownload}>
                        <Download className="h-5 w-5" />
                    </Button>
                </li>
            </ul>
        </CardContent>
      </Card>
    </div>
  );
}
