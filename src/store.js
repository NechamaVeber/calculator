import { configureStore, createSlice } from '@reduxjs/toolkit';

const calculatorSlice = createSlice({
    name: 'calculator',
    initialState: {
        display: '0',
        memory: 0
    },
    reducers: {
        inputNumber: (state, action) => {
            const number = action.payload;
            if (state.display === '0') {
                state.display = number;
            }
            else {
                state.display += number;
            }
        },
        inputOperator: (state, action) => {
            const operator = action.payload;
            if (state.display !== '0') {
                // בדוק אם התו האחרון הוא אופרטור
                const ops = ['+', '-', '*', '/'];
                const displayTrim = state.display.trim();
                const lastChar = displayTrim[displayTrim.length - 1];
                if (ops.includes(lastChar)) {
                    // מחליף את האופרטור האחרון
                    state.display = displayTrim.slice(0, -1) + operator + ' ';
                } else {
                    state.display += ` ${operator} `;
                }
            }
        },
        Equals: (state) => {
            try {
                state.display = String(eval(state.display));
            } catch {
                state.display = 'Error';
            }
        },
        clearDisplay: (state) => {
            state.display = '0';
        },
        MPlus: (state) => {
            state.memory= parseFloat(state.display);
        },
        MMinus: (state) => {
            state.memory = null
        },
        MRecall: (state) => {
             if (state.display === '0') {
                state.display = state.memory;
            }
            else {
                state.display += state.memory;
            }
        }
    }
});

const store = configureStore({
    reducer: {
        calculator: calculatorSlice.reducer
    }
});

export const {
    inputNumber,
    inputOperator,
    clearDisplay,
    MPlus,
    MMinus,
    MRecall,
    Equals
} = calculatorSlice.actions;

export { store };


