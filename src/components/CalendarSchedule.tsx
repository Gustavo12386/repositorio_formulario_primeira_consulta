import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { ptBR } from "date-fns/locale";
import "react-day-picker/style.css";
import styles from "./CalendarSchedule.module.scss";

interface DisponibilidadeDia {
  date: string;
  hours: string[];
}

interface Props {
  availability: DisponibilidadeDia[];
}

function CalendarSchedule({ availability }: Props) {
    const [selectedDate, setSelectedDate] = useState<Date>();

    const availableDates = availability.map(item => {
        const [year, month, day] = item.date.split("-").map(Number);
        return new Date(year, month - 1, day);
    });

    const selectedAvailability = availability.find(item => {
        if (!selectedDate) return false;

        const [year, month, day] = item.date.split("-").map(Number);

        return (
        selectedDate.getFullYear() === year &&
        selectedDate.getMonth() === month - 1 &&
        selectedDate.getDate() === day
        );
    }); 

   return(
       <div className={styles.container}>
      <DayPicker
        mode="single"
        locale={ptBR}
        selected={selectedDate}
        onSelect={setSelectedDate}
        disabled={[
          { before: new Date() },
          (date) =>
            !availableDates.some(
              available =>
                available.toDateString() === date.toDateString()
            )
        ]}
        modifiers={{
          available: availableDates
        }}
        modifiersClassNames={{
          available: styles.available
        }}
        showOutsideDays={false}
        fixedWeeks={false}
        className={styles.miniCalendar}
      />

      {selectedAvailability && (
        <div className={styles.hours}>
          <h4>
            Horários disponíveis
          </h4>

          <div className={styles.hoursList}>
            {selectedAvailability.hours.map(hour => (
              <span key={hour}>
                {hour.slice(0, 5)}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
   ); 
}

export default CalendarSchedule;
