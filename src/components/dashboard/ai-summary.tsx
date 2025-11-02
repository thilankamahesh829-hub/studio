'use client';

import { useState } from 'react';
import { generateWeeklyFinancialSummary } from '@/ai/flows/generate-weekly-financial-summary';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Bot } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import type { Transaction } from '@/lib/types';

export function AiSummary({ transactions }: { transactions: Transaction[] }) {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setSummary('');

    try {
      const revenue = transactions
        .filter((t) => t.type === 'revenue')
        .reduce((sum, t) => sum + t.amount, 0);
      const expenses = transactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      const result = await generateWeeklyFinancialSummary({
        revenue,
        expenses,
        profit: revenue - expenses,
        startDate: 'July 8, 2024',
        endDate: 'July 15, 2024',
      });
      setSummary(result.summary);
    } catch (error) {
      console.error('Failed to generate summary:', error);
      toast({
        title: 'Error',
        description: 'Failed to generate financial summary. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
            <Bot className="h-6 w-6" />
            <CardTitle>Smart Summary</CardTitle>
        </div>
        <Button size="sm" onClick={handleGenerateSummary} disabled={isLoading}>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        )}
        {summary && !isLoading && <p className="text-sm text-muted-foreground">{summary}</p>}
        {!summary && !isLoading && (
          <p className="text-sm text-muted-foreground">
            Click 'Generate' to get an AI-powered summary of your weekly financial trends.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
