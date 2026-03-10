import { createContext, useMemo, useReducer, type Dispatch, type ReactNode } from "react"
import { budgetReducer, initialState, type BudgetAction, type BudgetState } from "../reducers/budget-reducer"

type BudgetContentProps = {
    state: BudgetState
    dispatch: Dispatch<BudgetAction>
    totalExpenses: number
    remainingBudget: number
}

type BudgerProviderProps = {
    children: ReactNode
}
export const BudgetContext = createContext<BudgetContentProps>(null!)
export const BudgetProvider = ({ children }: BudgerProviderProps) => {
    const [state, dispatch] = useReducer(budgetReducer, initialState)

    const totalExpenses = useMemo(() => state.expenses.reduce((total, expense) => expense.amount + total, 0)
        , [state.expenses])
    const remainingBudget = state.budget - totalExpenses

    return (
        <BudgetContext.Provider
            value={{
                state,
                dispatch, 
                totalExpenses,
                remainingBudget
            }}>
            {children}
        </BudgetContext.Provider>
    )
}