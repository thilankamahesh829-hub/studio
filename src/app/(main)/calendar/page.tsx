import { PageHeader } from '@/components/page-header';
import { AppointmentCalendar } from '@/components/calendar/appointment-calendar';

export default function CalendarPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Appointment Calendar" />
      <AppointmentCalendar />
    </div>
  );
}
