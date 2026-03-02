import { useContext } from "react"
import { BudgetDispatchContext, BudgetStateContext } from "../context/BudgetContext"
import { AmountDisplay } from "./AmountDisplay"
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

export const BudgetTracker = () => {
  const dispatch = useContext(BudgetDispatchContext)
  const state = useContext(BudgetStateContext)

  const totalBudget = state.budget
  const spent = state.expenses.reduce((acc, exp) => acc + exp.amount, 0)
  const available = totalBudget - spent
  const percentage = totalBudget > 0 ? ((spent / totalBudget) * 100).toFixed(2) : 0

  return (
    <div className="relative flex flex-col md:flex-row items-center gap-10">
      <div className="w-40 h-40">
        <CircularProgressbar
          value={percentage} // Valor del progreso (0 - 100)
          text={`${percentage}%`} // Texto que se muestra dentro del círculo, en este caso el porcentaje
          styles={buildStyles({
            pathColor: (percentage < 100) ? '#3b82f6' : '#dc2626', // Color de la barra: azul si es menor a 100%, rojo si es 100%
            trailColor: '#F5F5F5' // Color del fondo de la barra (trayectoria no completada)
          })}
        />
        
      </div>

      <div className="flex flex-col gap-4">
        <button
          className="bg-pink-500 text-white font-bold py-2 px-4 rounded-lg"
          onClick={() => dispatch({ type: "reset-app" })}
        >
          Resetear App
        </button>
        <AmountDisplay label="Presupuesto" amount={totalBudget} />
        <AmountDisplay label="Disponible" amount={available} />
        <AmountDisplay label="Gastado" amount={spent} />
      </div>

      <button
  onClick={() => dispatch({ type: "show-modal" })}
  className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-4xl shadow-lg hover:bg-blue-700 transition-colors"
>
  +
</button>
    </div>
  )
}