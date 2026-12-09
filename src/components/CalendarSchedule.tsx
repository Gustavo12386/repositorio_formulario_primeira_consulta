import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { ptBR } from "date-fns/locale";
import "react-day-picker/style.css";
import styles from "./CalendarSchedule.module.scss";
import especialidades from "../services/especialidades.json";

interface Props {
  especializationId: string;
}

function CalendarSchedule({ especializationId }: Props) {
    const [selectedDate, setSelectedDate] = useState<Date>();
   
    // Filtra somente os dados do profissional selecionado
  const professionalAvailability = especialidades.filter(
    item => item.especializationId === especializationId
  );

  const availableDates = professionalAvailability.map(item => {
    const [year, month, day] = item.date.split("-").map(Number);
    return new Date(year, month - 1, day);
  });

  // Procura a disponibilidade do profissional na data selecionada
  const selectedAvailability = professionalAvailability.find(item => {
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
          available: availableDates,
          today: new Date()
        }}
        modifiersClassNames={{
          available: styles.available,
          today: styles.today
        }}
        showOutsideDays={false}
        fixedWeeks={false}
        className={styles.miniCalendar}
      />
      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <span className={`${styles.legendColor} ${styles.todayColor}`} />
          <span>Hoje</span>
        </div>

        <div className={styles.legendItem}>
          <span className={`${styles.legendColor} ${styles.availableColor}`} />
          <span>Dias disponíveis</span>
        </div>
      </div>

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
