import type { Tender } from '@/lib/placeholder-data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, DollarSign, Tag, MoreVertical } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format, formatDistanceToNow } from 'date-fns';

type StatusVariant = 'default' | 'secondary' | 'destructive' | 'outline';

const statusVariants: Record<Tender['status'], StatusVariant> = {
  Open: 'default',
  'Under Evaluation': 'secondary',
  Closed: 'outline',
  Awarded: 'destructive', // Using destructive for visual difference, can be changed
};

const statusColors: Record<Tender['status'], string> = {
  Open: 'bg-green-500',
  'Under Evaluation': 'bg-yellow-500',
  Closed: 'bg-gray-500',
  Awarded: 'bg-blue-500',
};


export function TenderCard({ tender }: { tender: Tender }) {
  const deadlineDate = new Date(tender.deadline);
  const isPast = deadlineDate < new Date();

  return (
    <Card className="flex flex-col h-full shadow-md hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <div className="flex justify-between items-start gap-4">
          <CardTitle className="font-headline text-lg leading-tight">{tender.title}</CardTitle>
          <Badge variant={statusVariants[tender.status]} className="flex-shrink-0">
             <span className={cn("w-2 h-2 rounded-full mr-2", statusColors[tender.status])}></span>
            {tender.status}
          </Badge>
        </div>
        <CardDescription className="line-clamp-2 pt-2">{tender.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-3 text-sm">
        <div className="flex items-center text-muted-foreground">
          <Tag className="w-4 h-4 mr-2" />
          <span>{tender.category}</span>
        </div>
        <div className="flex items-center text-muted-foreground">
          <DollarSign className="w-4 h-4 mr-2" />
          <span>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(tender.value)}</span>
        </div>
        <div className={cn("flex items-center", isPast ? "text-destructive" : "text-muted-foreground")}>
          <Calendar className="w-4 h-4 mr-2" />
          <span>{isPast ? 'Closed' : 'Closes'} {formatDistanceToNow(deadlineDate, { addSuffix: true })} ({format(deadlineDate, 'MMM d, yyyy')})</span>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline">View Details</Button>
        <Button variant="ghost" size="icon">
          <MoreVertical className="h-4 w-4" />
          <span className="sr-only">More options</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
