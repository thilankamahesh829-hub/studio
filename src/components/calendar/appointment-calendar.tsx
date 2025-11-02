'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, PlusCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { appointments as initialAppointments } from '@/lib/data';
import type { Appointment } from '@/lib/types';

export function AppointmentCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);

  const selectedDayAppointments = appointments.filter(
    (appointment) =>
      format(new Date(appointment.date), 'yyyy-MM-dd') ===
      (date ? format(date, 'yyyy-MM-dd') : '')
  );

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardContent className="p-2">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="w-full"
            modifiers={{
                hasAppointment: appointments.map(a => new Date(a.date))
            }}
            modifiersStyles={{
                hasAppointment: {
                    position: 'relative',
                    overflow: 'visible'
                }
            }}
            components={{
                DayContent: (props) => {
                    const hasAppointment = appointments.some(
                        a => format(new Date(a.date), 'yyyy-MM-dd') === format(props.date, 'yyyy-MM-dd')
                    );
                    return (
                        <div className="relative">
                            {props.date.getDate()}
                            {hasAppointment && <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-primary" />}
                        </div>
                    );
                }
            }}
          />
        </CardContent>
      </Card>
      <Card className="lg:col-span-1">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>
              {date ? format(date, 'MMMM d, yyyy') : 'Appointments'}
            </CardTitle>
            <Button size="sm" variant="ghost">
              <PlusCircle className="mr-2 h-4 w-4" />
              Add
            </Button>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {selectedDayAppointments.length > 0 ? (
            selectedDayAppointments.map((appointment, index) => (
              <div key={appointment.id}>
                {index > 0 && <Separator className="my-2" />}
                <div className="flex flex-col gap-1">
                  <p className="font-semibold">{appointment.title}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{appointment.startTime} - {appointment.endTime}</span>
                  </div>
                  {appointment.notes && <p className="text-sm text-muted-foreground">{appointment.notes}</p>}
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground pt-8">
              <CalendarIcon className="h-12 w-12 mb-2" />
              <p>No appointments for this day.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
