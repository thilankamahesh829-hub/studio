import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Appointment } from '@/lib/types';
import { Calendar } from "lucide-react";

export function UpcomingAppointments({ appointments }: { appointments: Appointment[] }) {
  const upcoming = appointments
    .filter(a => new Date(a.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 4);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Appointments</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {upcoming.length > 0 ? upcoming.map(appointment => (
          <div key={appointment.id} className="flex items-center gap-4">
            <Avatar className="hidden h-9 w-9 sm:flex">
              <AvatarFallback className="bg-primary text-primary-foreground">
                <Calendar className="h-5 w-5" />
              </AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <p className="text-sm font-medium leading-none">{appointment.title}</p>
              <p className="text-sm text-muted-foreground">{new Date(appointment.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })} at {appointment.startTime}</p>
            </div>
          </div>
        )) : (
            <p className="text-sm text-muted-foreground">No upcoming appointments.</p>
        )}
      </CardContent>
    </Card>
  );
}
