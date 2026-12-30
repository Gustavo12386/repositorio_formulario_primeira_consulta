import styles from './FormDados.module.scss'
import { useState, useEffect, type ChangeEvent } from "react";
import { useSearchParams } from "react-router-dom";
import FormPagamento from './FormPagamento';
import {Link} from 'react-router-dom';

const API_URL = "http://localhost:8080";

function FormDados() {
  
  const [searchParams] = useSearchParams();

  const especialityId =
  searchParams.get("especialityId") || "";

  const especializationName =
  searchParams.get("especializationName") || "";

  const [dates, setDates] = useState([]);
  const [hours, setHours] = useState([]);
  const [dateBirth, setDateBirth] = useState("");
  const [ageError, setAgeError] = useState("");
  const [dateSelected, setDateSelected] = useState("");
  const [hourSelected, setHourSelected] = useState(""); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [text, setText] = useState('');
  const limit = 15;    
  const [informationId, setInformationId] =
  useState<string | null>(null);  
  const [formDados, setFormDados] = useState(true);
  const [formpayment, setFormpayment] = useState(false);
  const TelMask = (e: ChangeEvent<HTMLInputElement>) => {
      setText(e.target.value);     
  };

  useEffect(() => {

  if (!especialityId) {
    setError("Profissional não identificado.");
    return;
  }

  const loadDates = async () => {

    try {

      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/especialities/${especialityId}/dates`
      );

      if (!response.ok) {
        throw new Error("Erro ao consultar datas.");
      }

      const data = await response.json();

      setDates(data);

    } catch (error) {

      setError(error.message);

    } finally {

      setLoading(false);

    }

  };

  loadDates();

}, [especialityId]);

  const handleDateChange = async (dateId) => {
  setDateSelected(dateId);
  setHourSelected("");
  setHours([]);

  try {
    const response = await fetch(
      `http://localhost:8080/especialities/${especialityId}/dates/${dateId}/hours`
    );

    if (!response.ok) {
      throw new Error("Não foi possível carregar os horários.");
    }

    const data = await response.json();
    setHours(data);
  } catch (error) {
    setError(error.message);
  }
};

const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  if (!especialityId || !dateSelected || !hourSelected) {
    setError("Selecione a especialidade, a data e o horário.");
    return;
  }

  // Localizar a data selecionada pelo UUID
  const selectedDate = dates.find(
    (date) => date.dateId === dateSelected
  );

  if (!selectedDate) {
    setError("A data selecionada não foi encontrada.");
    return;
  }

  const formData = new FormData(e.currentTarget);

  const payload = {
     especialityId,
     especializationName,
      name: formData.get("nome"),
      phone: formData.get("telefone"),
      email: formData.get("email"),
      date_birth: formData.get("data_nascimento"),
      date_scheduled: selectedDate.currentDate,
      hour: hourSelected,
      question1: formData.get("motivo"),
      question2: formData.get("historico_psicologico"),
      question3: formData.get("expectativas")
  };

  try {
    setLoading(true);
    

    const response = await fetch(
      `${API_URL}/patient/first-consultation`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      }
    );

    const result = await response.json();

    if (!result.id) {
      throw new Error(
        "O cadastro não retornou o identificador do paciente."
      );
    }

    setInformationId(result.id);    
    setFormDados(false);
    setFormpayment(true);

    if (!response.ok) {
      throw new Error(
        result.message || "Não foi possível realizar o cadastro."
      );
    }
    console.log("Cadastro realizado:", result);

  } catch (error) {
    setError(error.message);
    console.error("Erro no cadastro:", error);

  } finally {
    setLoading(false);
  }
};



function calculateAge(birthDate: string): number {
  const today = new Date();
  const birth = new Date(`${birthDate}T00:00:00`);

  let age = today.getFullYear() - birth.getFullYear();

  const monthDifference = today.getMonth() - birth.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getDate() < birth.getDate())
  ) {
    age--;
  }

  return age;
}

  return(
    <>
    {formDados && (
    <>
    <main className={styles.consult}>
       <header className={styles.consultheader}>
        <h1>Realize sua Primeira Consulta</h1>        
       </header>        
    </main>
  
    <form className={styles.consultform} onSubmit={handleSubmit}>   
    <input
      type="hidden"
      name="especialityId"
      value={especialityId}
    />

    <input
      type="hidden"
      name="especiality_name"
      value={especializationName}
    /> 
    <div className={styles.field}>
        <label>Nome Completo:</label>
        <input
          type="text"
          id="nome"
          name="nome"
          placeholder="Digite seu nome completo"          
          required
        />
      </div>

      <div className={styles.field}>
        <label>Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Digite seu email"         
          required
        />
      </div>

      <div className={styles.field}>
        <label>Data de nascimento:</label>
        <input
          type="date"
          id="nascimento"
          name="data_nascimento"
          required
           onChange={(event) => {
          const value = event.target.value;

          setDateBirth(value);

          if (!value) {
            setAgeError("");
            return;
          }

          const age = calculateAge(value);

          if (age < 16) {
            setAgeError("O cadastro não é permitido para menores de 16 anos.");
          } else if (age > 80) {
            setAgeError("O cadastro não é permitido para pessoas acima de 80 anos.");
          } else {
            setAgeError("");
          }
        }}
        />
          {ageError && (
            <span className={styles.error}>
              {ageError}
            </span>
          )}
      </div>

      <div className={styles.field}>
        <label>Telefone (WhatsApp):</label>
        <input
          type="tel"
          id="telefone"
          name="telefone"
          placeholder="(00) 00000 - 0000"
          onChange={TelMask} maxLength={limit}  
          value={text}         
          required
        />
      </div>
     
      <div className={styles.field}>
        <label>Agende sua data:</label>
          <select
            id="data_consulta"
            name="data_consulta"
            value={dateSelected}
            onChange={(e) => handleDateChange(e.target.value)}
            required
            disabled={!especialityId || dates.length === 0}
          >
            <option value="" disabled>
              Selecione uma data disponível:
            </option>

            {dates.map((date) => (
              <option key={date.dateId} value={date.dateId}>
                {date.currentDate}
              </option>
            ))}

          </select>
      </div>

      <div className={styles.field}>
        <label>Agende seu horário:</label>
           <select
            id="horario"
            name="horario"
            value={hourSelected}
            onChange={(e) => setHourSelected(e.target.value)}
            required
            disabled={!dateSelected || hours.length === 0}
          >
          <option value="" selected disabled>
            Selecione um horário disponível:
          </option>
              {hours.map((hour) => (
            <option key={hour.hourId} value={hour.currentHour}>
              {hour.currentHour}
            </option>
          ))}
        </select>
      </div>
     
      <div className={styles.field}>
        <label>
          Qual é o principal motivo da busca por atendimento?
        </label>
        <textarea
          id="motivo"
          name="motivo"
          placeholder="Compartilhe o que te motivou a buscar por atendimento psicológico"          
          required
        ></textarea>
      </div>
      
      <fieldset className={styles.history}>
        <label className={styles.question}>
          Já realizou acompanhamento psicológico anteriormente?
        </label>

        <label>
          <input
            type="radio"
            id="historico_sim"
            name="historico_psicologico"
            value="sim"
            required
          />
          Sim
        </label>

        <label>
          <input
            type="radio"
            id="historico_nao"
            name="historico_psicologico"
            value="nao"
            required            
          />
          Não
        </label>
      </fieldset>

    
      <div className={styles.field}>
        <label>
          O que você espera alcançar com o acompanhamento?
        </label>
        <textarea
          id="expectativas"
          name="expectativas"
          placeholder="Descreva suas expectativas (opcional)"         
        ></textarea>
      </div>

      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
      <br></br>
      <div className={styles['consult-actions']}>
        <button type="submit"
        className={styles['btn-next']}
        disabled={!!ageError || !dateBirth || loading}     
        >
        {loading ? "Avançando..." : "Avançar"}
        </button>
        <Link to="https://docs.google.com/forms/d/e/1FAIpQLSeBhY1JEZPk51g2Hsi6PZDGiodNRl4FkuCRj7sFZz1ygmpmBA/viewform?usp=publish-editor"
        id="btn-dificulty" className={styles['btn-dificulty']} type='button'>
          Estou com dificuldades para realizar o cadastro
        </Link>        
      </div>
    </form>
    </>
    )}
    <br></br>
      {formpayment && informationId && (
      <FormPagamento
        informationId={informationId}       
      />
     )}
      
    </>
  );  
   
}

export default FormDados