import { useState, useContext } from "react"
import { BudgetDispatchContext } from "../context/BudgetContext.jsx"

function BudgetForm() {
  const [budget, setBudget] = useState("")
  const isInvalid = !budget || isNaN(budget) || budget <= 0

  const dispatch = useContext(BudgetDispatchContext)

  const handleChange = (e) => setBudget(Number(e.target.value))

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch({
      type: "add-budget",
      payload: { budget }
    })
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="flex flex-col space-y-5">
        <label 
          htmlFor="budget" 
          className="text-4xl text-blue-600 font-bold text-center"
        >
          Definir presupuesto
        </label>
      </div>
      <input 
        type="number"
        id="budget"
        name="budget"
        placeholder="Define tu presupuesto"
        className="w-full bg-white border border-gray-200 p-2"
        value={budget}
        onChange={handleChange}
      />
      <input 
        type="submit"
        value="Definir presupuesto"
        disabled={isInvalid}
        className="bg-blue-600 hover:bg-blue-700 cursor-pointer w-full p-2 text-white font-black uppercase disabled:opacity-40" 
      />
    </form>
  )
}

export default BudgetForm