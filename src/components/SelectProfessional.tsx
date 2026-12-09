import styles from './SelectProfessional.module.scss'
import especialidades from "../services/especialidades.json";
import { useNavigate } from 'react-router-dom';
import CalendarSchedule from './CalendarSchedule';
import { useState } from 'react';

function SelectProfessional() { 

    const navigate = useNavigate();
    const [showAvailability, setShowAvailability] = useState(false);

    const handleSelectProfessional = (especialidade) => {

    navigate(
      `/primeira-consulta?especialityId=${especialidade.especializationId}
      &especializationName=${especialidade.especializationName}`
    );

  };     
 
   return (   
    <>  
      <h1 className={styles.title}>Escolha o Profissional e a Especialidade que você deseja realizar o atendimento online</h1>   
      <section className={styles.cardscolumn}>        
         {especialidades.map((especialidade) => (  
            <div key={especialidade.especializationId}> 
               <div className={styles.professionalContainer} key={especialidade.especializationId}>
                  <div className={styles.professionalHeader}>
                     <img className={styles.image} src={especialidade.Image} alt="Imagem" />              
                  </div>            
                  <div className={styles.professionalCard}>
                     <h2 className={styles.subtitle}>{especialidade.professionalName}</h2>   
                     <div className={styles.professionalInfo}>
                        <p className={styles.text}>Especialidade: {especialidade.especializationName}</p>
                     </div> 
                     <div className={styles.price}>
                        <p className={styles.text}>Valor da Consulta: R${especialidade.especializationValue}</p>
                     </div>                   
                     {showAvailability && (
                        <CalendarSchedule
                            especializationId={especialidade.especializationId}
                        />
                     )}
                     <button
                        type="button"
                        className={styles.buttonAvailability}
                        onClick={() => setShowAvailability(!showAvailability)}
                        >
                        {showAvailability
                           ? "Ocultar disponibilidade"
                           : "Mostrar disponibilidade"}
                        </button>
                     <div className={styles.divbutton}>
                        <button
                        className={styles.buttonchoice}
                        type='button'
                        onClick={() => handleSelectProfessional(especialidade)}
                        >
                        Escolher Especialista
                       </button>        
                     </div>            
                  </div>   
               </div>                   
           </div> 
          ))}
      </section>     
     </>
   )  
}    

export default SelectProfessional